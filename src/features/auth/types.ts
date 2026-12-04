import type { Role } from '@/config/roles'

export interface AuthUser {
  id: string
  name: string
  email: string
  avatarUrl?: string | null
  role: Role
  /** Permission strings granted by the backend, e.g. "users.read" or "*" */
  permissions: string[]
}

export interface LoginResponse {
  accessToken: string
  user: AuthUser
}

export interface RefreshResponse {
  accessToken: string
}
