import { ApiError, type ApiErrorShape } from "../types/auth"

// Keep API calls on the frontend origin. Vite proxies /api to Django during
// development, which also works when the UI is opened from another device on
// the local network (where 127.0.0.1 would refer to that device).
const DEFAULT_API_BASE_URL = `${window.location.origin}/api`
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL).replace(/\/$/, "")

let getAccessToken: (() => string | null) | undefined
let onUnauthorized: (() => void) | undefined

export function configureApiClient(config: {
  getAccessToken: () => string | null
  onUnauthorized: () => void
}) {
  getAccessToken = config.getAccessToken
  onUnauthorized = config.onUnauthorized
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
  const token = getAccessToken?.()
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
  const data = (await response.json().catch(() => null)) as ApiErrorShape | null
  if (!response.ok) {
    if (response.status === 401) onUnauthorized?.()
    const message = errorMessage(data)
    const fallbackMessage = response.status === 404
      ? `HTTP 404 for ${method} ${url}. The backend has no matching route; check the API base URL and route configuration.`
      : `The server returned HTTP ${response.status} for ${method} ${url} without an error message. Please check the API service logs.`
    throw new ApiError(
      response.status,
      data,
      message || fallbackMessage,
    )
  }
  return data as T
}
