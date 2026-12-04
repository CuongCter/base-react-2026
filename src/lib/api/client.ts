import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'

import { env } from '@/config/env'

import { toApiError } from './errors'

/**
 * Hooks the auth feature plugs into the HTTP client.
 * Kept as an injection point so `lib/` never imports from `features/`.
 */
export interface AuthHandlers {
  getAccessToken: () => string | null
  /** Exchanges the httpOnly refresh cookie for a new access token. */
  refreshAccessToken: () => Promise<string>
  /** Called when the session cannot be recovered (refresh failed). */
  onSessionExpired: () => void
}

let authHandlers: AuthHandlers | null = null
let refreshPromise: Promise<string> | null = null

export function registerAuthHandlers(handlers: AuthHandlers) {
  authHandlers = handlers
}

/** Requests that must never trigger a token refresh (would loop). */
const AUTH_ENDPOINTS = ['/auth/login', '/auth/refresh', '/auth/logout']

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean }

export const api = axios.create({
  baseURL: env.VITE_API_URL,
  // Send the httpOnly refresh-token cookie on cross-origin requests
  withCredentials: true,
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = authHandlers?.getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/**
 * Refresh the access token once, even if many requests fail with 401 at the same time:
 * all of them wait on the same promise, then replay with the new token.
 */
function refreshOnce(handlers: AuthHandlers) {
  refreshPromise ??= handlers.refreshAccessToken().finally(() => {
    refreshPromise = null
  })
  return refreshPromise
}

api.interceptors.response.use(undefined, async (error: AxiosError) => {
  const config = error.config as RetriableConfig | undefined
  const isAuthEndpoint = AUTH_ENDPOINTS.some((path) => config?.url?.startsWith(path))

  if (
    error.response?.status !== 401 ||
    !config ||
    config._retry ||
    isAuthEndpoint ||
    !authHandlers
  ) {
    throw toApiError(error)
  }

  config._retry = true
  const handlers = authHandlers
  try {
    const token = await refreshOnce(handlers)
    config.headers.Authorization = `Bearer ${token}`
  } catch {
    handlers.onSessionExpired()
    throw toApiError(error)
  }
  return api(config)
})
