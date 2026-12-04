import { useAuthStore } from '../store'

export function useAuth() {
  const user = useAuthStore((state) => state.user)
  const status = useAuthStore((state) => state.status)
  return { user, status, isAuthenticated: status === 'authenticated' }
}

/** Current user; only call inside the protected layout where a session is guaranteed. */
export function useCurrentUser() {
  const user = useAuthStore((state) => state.user)
  if (!user) throw new Error('useCurrentUser must be used inside an authenticated route')
  return user
}
