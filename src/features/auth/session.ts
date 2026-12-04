import { registerAuthHandlers } from '@/lib/api'

import { authApi } from './api/auth-api'
import { useAuthStore } from './store'
import type { AuthUser } from './types'

let bootstrapPromise: Promise<AuthUser | null> | null = null

async function bootstrapSession(): Promise<AuthUser | null> {
  const store = useAuthStore.getState()
  try {
    const { accessToken } = await authApi.refresh()
    store.setAccessToken(accessToken)
    const user = await authApi.me()
    store.setSession({ user, accessToken })
    return user
  } catch {
    store.clearSession()
    return null
  }
}

/**
 * Resolves the current user, restoring the session from the refresh cookie on first call
 * (e.g. after a page reload, when the in-memory access token is gone).
 */
export function ensureSession(): Promise<AuthUser | null> {
  const { status, user } = useAuthStore.getState()
  if (status === 'authenticated') return Promise.resolve(user)
  if (status === 'unauthenticated') return Promise.resolve(null)
  bootstrapPromise ??= bootstrapSession().finally(() => {
    bootstrapPromise = null
  })
  return bootstrapPromise
}

/** Wire the HTTP client to the auth store. Call once at startup. */
export function setupAuth() {
  registerAuthHandlers({
    getAccessToken: () => useAuthStore.getState().accessToken,
    refreshAccessToken: async () => {
      const { accessToken } = await authApi.refresh()
      useAuthStore.getState().setAccessToken(accessToken)
      return accessToken
    },
    // The protected layout reacts to this and redirects to /login
    onSessionExpired: () => useAuthStore.getState().clearSession('expired'),
  })
}
