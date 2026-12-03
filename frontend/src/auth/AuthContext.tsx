import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { configureApiClient, isJwtExpired, request } from "../api/client"
import { ApiError, type AuthResponse, type AuthTokens, type LoginInput, type Profile, type RegisterInput, type Role, type User } from "../types/auth"

const STORAGE_KEY = "negiluai.auth"

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  role: Role | null
  isLoading: boolean
  login: (input: LoginInput) => Promise<User>
  register: (input: RegisterInput) => Promise<User>
  logout: () => void
  refreshProfile: () => Promise<User>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function readStoredAuth(): { tokens: AuthTokens; user: User } | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null")
    if (!parsed?.tokens?.access || !parsed?.tokens?.refresh || !parsed?.user) {
      return null
    }
    if (isJwtExpired(parsed.tokens.access) && isJwtExpired(parsed.tokens.refresh, 5)) {
      localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return parsed
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<AuthTokens | null>(() => readStoredAuth()?.tokens ?? null)
  const tokensRef = useRef<AuthTokens | null>(tokens)
  const [user, setUser] = useState<User | null>(() => readStoredAuth()?.user ?? null)
  const userRef = useRef<User | null>(user)
  const profileRefreshRef = useRef<Promise<User> | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    userRef.current = user
  }, [user])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    tokensRef.current = null
    setTokens(null)
    setUser(null)
  }, [])

  const persist = useCallback((nextTokens: AuthTokens, nextUser: User) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tokens: nextTokens, user: nextUser }))
    tokensRef.current = nextTokens
    setTokens(nextTokens)
    setUser(nextUser)
  }, [])

  const resolveRole = (profile: Partial<Profile>, fallbackRole?: Role | null): Role => {
    if (profile.role && (profile.role === "farmer" || profile.role === "consumer" || profile.role === "admin")) {
      return profile.role
    }
    if (fallbackRole && (fallbackRole === "farmer" || fallbackRole === "consumer" || fallbackRole === "admin")) {
      return fallbackRole
    }
    if (profile.is_staff || profile.is_superuser) {
      return "admin"
    }
    return "consumer"
  }

  const refreshProfile = useCallback(async () => {
    if (profileRefreshRef.current) {
      return profileRefreshRef.current
    }
    const promise = (async () => {
      const profile = await request<Profile>("/profile/")
      const currentTokens = tokensRef.current
      if (!currentTokens) throw new Error("You are not logged in.")
      const normalizedUser: User = {
        ...profile,
        role: resolveRole(profile, userRef.current?.role),
      }
      persist(currentTokens, normalizedUser)
      return normalizedUser
    })()
    profileRefreshRef.current = promise
    try {
      return await promise
    } finally {
      profileRefreshRef.current = null
    }
  }, [persist])

  useEffect(() => {
    configureApiClient({
      getAccessToken: () => tokensRef.current?.access ?? null,
      getRefreshToken: () => tokensRef.current?.refresh ?? null,
      onTokenRefreshed: (newAccessToken: string) => {
        if (tokensRef.current) {
          const nextTokens: AuthTokens = {
            ...tokensRef.current,
            access: newAccessToken,
          }
          tokensRef.current = nextTokens
          setTokens(nextTokens)
          if (userRef.current) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ tokens: nextTokens, user: userRef.current }))
          }
        }
      },
      onUnauthorized: () => {
        logout()
      },
    })
  }, [logout])

  useEffect(() => {
    if (!tokens) {
      setIsLoading(false)
      return
    }
    refreshProfile()
      .catch((err) => {
        if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
          logout()
        }
      })
      .finally(() => setIsLoading(false))
  }, []) // Restore once; the stored user remains available during hydration.

  const login = useCallback(async (input: LoginInput) => {
    const response = await request<AuthResponse>("/login/", { method: "POST", body: JSON.stringify(input) })
    const profile = await request<Profile>("/profile/", {
      headers: { Authorization: `Bearer ${response.access}` },
    })
    const normalizedUser: User = {
      ...profile,
      role: resolveRole(profile, response.user?.role),
    }
    persist({ access: response.access, refresh: response.refresh }, normalizedUser)
    return normalizedUser
  }, [persist])

  const register = useCallback(async ({ farmerProfile, ...input }: RegisterInput) => {
    await request<{ message: string }>("/register/", {
      method: "POST",
      body: JSON.stringify({ ...input, ...(farmerProfile ? { farmer_profile: farmerProfile } : {}) }),
    })
    try {
      return await login({ username: input.username, password: input.password })
    } catch {
      throw new Error("Your account was created, but automatic sign-in failed. Please sign in with your new username and password.")
    }
  }, [login])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isAuthenticated: Boolean(user && tokens),
    role: user?.role ?? null,
    isLoading,
    login,
    register,
    logout,
    refreshProfile,
  }), [isLoading, login, logout, refreshProfile, register, tokens, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}
