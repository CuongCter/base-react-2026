import { create } from 'zustand'

import type { AuthUser } from './types'

export type AuthStatus = 'idle' | 'authenticated' | 'unauthenticated'

/** Why the last session ended: decides whether to come back to the page after login. */
export type SessionEndReason = 'logout' | 'expired'

interface AuthState {
  status: AuthStatus
  user: AuthUser | null
  /** Kept in memory only (never persisted) to limit XSS exposure. */
  accessToken: string | null
  sessionEndReason: SessionEndReason | null
  setSession: (session: { user: AuthUser; accessToken: string }) => void
  setAccessToken: (accessToken: string) => void
  clearSession: (reason?: SessionEndReason) => void
}

export const useAuthStore = create<AuthState>()((set) => ({
  status: 'idle',
  user: null,
  accessToken: null,
  sessionEndReason: null,
  setSession: ({ user, accessToken }) =>
    set({ status: 'authenticated', user, accessToken, sessionEndReason: null }),
  setAccessToken: (accessToken) => set({ accessToken }),
  clearSession: (reason = 'expired') =>
    set({ status: 'unauthenticated', user: null, accessToken: null, sessionEndReason: reason }),
}))
