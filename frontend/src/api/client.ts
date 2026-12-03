import { ApiError, type ApiErrorShape } from "../types/auth"

// Keep API calls on the frontend origin. Vite proxies /api to Django during
// development, which also works when the UI is opened from another device on
// the local network (where 127.0.0.1 would refer to that device).
const DEFAULT_API_BASE_URL = `${window.location.origin}/api`
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL).replace(/\/$/, "")

let getAccessToken: (() => string | null) | undefined
let getRefreshToken: (() => string | null) | undefined
let onTokenRefreshed: ((newAccessToken: string) => void) | undefined
let onUnauthorized: (() => void) | undefined

export function configureApiClient(config: {
  getAccessToken: () => string | null
  getRefreshToken?: () => string | null
  onTokenRefreshed?: (newAccessToken: string) => void
  onUnauthorized: () => void
}) {
  getAccessToken = config.getAccessToken
  getRefreshToken = config.getRefreshToken
  onTokenRefreshed = config.onTokenRefreshed
  onUnauthorized = config.onUnauthorized
}

let refreshPromise: Promise<string | null> | null = null

export function isJwtExpired(token: string | null | undefined, skewSeconds = 15): boolean {
  if (!token) return true
  const parts = token.split(".")
  if (parts.length !== 3) return true
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/")
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=")
    const payload = JSON.parse(atob(padded)) as { exp?: unknown }
    if (typeof payload.exp !== "number") return false
    return payload.exp <= Math.floor(Date.now() / 1000) + skewSeconds
  } catch {
    return true
  }
}

async function requestTokenRefresh(): Promise<string | null> {
  if (refreshPromise) {
    return refreshPromise
  }
  const refresh = getRefreshToken?.()
  if (!refresh || isJwtExpired(refresh, 5)) {
    return null
  }
  refreshPromise = (async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/token/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh }),
      })
      if (!res.ok) {
        return null
      }
      const data = await res.json()
      if (data?.access && typeof data.access === "string") {
        onTokenRefreshed?.(data.access)
        return data.access
      }
      return null
    } catch {
      return null
    } finally {
      refreshPromise = null
    }
  })()
  return refreshPromise
}

function formatErrorValue(value: unknown): string {
  if (typeof value === "string") return value
  if (typeof value === "number") return String(value)
  if (Array.isArray(value)) return value.map(formatErrorValue).filter(Boolean).join(" ")
  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([field, message]) => {
        const detail = formatErrorValue(message)
        return detail ? `${field}: ${detail}` : ""
      })
      .filter(Boolean)
      .join("; ")
  }
  return ""
}

function errorMessage(data: ApiErrorShape | null): string {
  if (!data) return ""
  const priority = data.detail ?? data.error ?? data.message ?? data.non_field_errors
  if (priority !== undefined) return formatErrorValue(priority)
  return formatErrorValue(data)
}

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let token = getAccessToken?.() ?? null
  const isAuthBypassPath =
    path.startsWith("/token/refresh") || path === "/login/" || path === "/register/"

  // Proactively refresh or clear expired stored tokens so public endpoints don't
  // receive stale Bearer headers and protected endpoints don't emit avoidable 401s.
  if (token && isJwtExpired(token) && !isAuthBypassPath) {
    const refreshed = await requestTokenRefresh()
    if (refreshed) {
      token = refreshed
    } else {
      token = null
      onUnauthorized?.()
    }
  }

  const method = (options.method ?? "GET").toUpperCase()
  const url = `${API_BASE_URL}${path}`
  let response: Response
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        ...(options.body instanceof FormData ? {} : options.body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })
  } catch (err: any) {
    throw new ApiError(
      0,
      { error: "Unable to connect to the server. Please verify the backend service is running." },
      "Unable to connect to backend server (http://127.0.0.1:8000). Please check your connection."
    )
  }

  // If 401 Unauthorized, try refreshing the access token if available
  if (response.status === 401 && !isAuthBypassPath) {
    const newAccessToken = await requestTokenRefresh()
    if (newAccessToken) {
      try {
        response = await fetch(url, {
          ...options,
          headers: {
            ...(options.body instanceof FormData ? {} : options.body ? { "Content-Type": "application/json" } : {}),
            ...options.headers,
            Authorization: `Bearer ${newAccessToken}`,
          },
        })
      } catch (err: any) {
        throw new ApiError(
          0,
          { error: "Unable to connect to the server. Please verify the backend service is running." },
          "Unable to connect to backend server (http://127.0.0.1:8000). Please check your connection."
        )
      }
    }
  }

  const data = (await response.json().catch(() => null)) as ApiErrorShape | null
  if (!response.ok) {
    if (response.status === 401) onUnauthorized?.()
    const message = errorMessage(data)
    const fallbackMessage = response.status === 404
      ? `HTTP 404 for ${method} ${url}. The backend has no matching route; check the API base URL and route configuration.`
      : response.status >= 502 && response.status <= 504
        ? `HTTP ${response.status} for ${method} ${url}. Unable to reach the backend API server (http://127.0.0.1:8000); please verify the Django server is running.`
        : `The server returned HTTP ${response.status} for ${method} ${url} without an error message. Please check the API service logs.`
    throw new ApiError(
      response.status,
      data,
      message || fallbackMessage,
    )
  }
  return data as T
}
