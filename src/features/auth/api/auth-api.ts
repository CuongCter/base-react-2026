import { api } from '@/lib/api'

import type { LoginInput } from '../schemas'
import type { AuthUser, LoginResponse, RefreshResponse } from '../types'

export const authApi = {
  /** The backend sets the refresh token as an httpOnly cookie on this response. */
  login: (input: LoginInput) => api.post<LoginResponse>('/auth/login', input).then((r) => r.data),

  /** Uses the httpOnly refresh-token cookie, returns a new access token. */
  refresh: () => api.post<RefreshResponse>('/auth/refresh').then((r) => r.data),

  me: () => api.get<AuthUser>('/auth/me').then((r) => r.data),

  /** The backend clears the refresh-token cookie. */
  logout: () => api.post<void>('/auth/logout').then(() => undefined),
}
