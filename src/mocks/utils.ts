import { HttpResponse } from 'msw'

import { env } from '@/config/env'
import { hasPermission, type Permission } from '@/config/permissions'
import type { AuthUser } from '@/features/auth'
import type { User } from '@/features/users'

import { ROLE_PERMISSIONS, db } from './data/db'

export const apiUrl = (path: string) => `${env.VITE_API_URL.replace(/\/$/, '')}${path}`

export const ACCESS_TOKEN_TTL_MS = 5 * 60 * 1000
export const REFRESH_COOKIE = 'mock_refresh_token'

/** Fake JWT: `mock.<userId>.<expiresAt>`. Never do this for real. */
export function createAccessToken(userId: string, ttl = ACCESS_TOKEN_TTL_MS) {
  return `mock.${userId}.${Date.now() + ttl}`
}

export function toAuthUser(user: User): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl ?? null,
    role: user.role,
    permissions: ROLE_PERMISSIONS[user.role],
  }
}

/**
 * NOTE: a real backend sends `HttpOnly; Secure`. MSW stores mocked cookies through
 * `document.cookie`, which cannot set HttpOnly cookies, so the mock omits the flag.
 */
export function refreshCookie(userId: string | null) {
  return userId
    ? `${REFRESH_COOKIE}=${userId}; Path=/; SameSite=Lax; Max-Age=${7 * 24 * 3600}`
    : `${REFRESH_COOKIE}=; Path=/; SameSite=Lax; Max-Age=0`
}

export function errorResponse(status: number, message: string, code?: string) {
  return HttpResponse.json({ message, code }, { status })
}

type AuthResult = { user: User; error?: never } | { user?: never; error: Response }

/** Validates the Bearer token and (optionally) a permission, like backend middleware. */
export function authenticate(request: Request, permission?: Permission): AuthResult {
  const header = request.headers.get('Authorization')
  const [, userId, expiresAt] = header?.replace(/^Bearer /, '').split('.') ?? []

  if (!userId || !expiresAt || Number(expiresAt) < Date.now()) {
    return { error: errorResponse(401, 'Unauthorized', 'UNAUTHORIZED') }
  }
  const user = db.users.find((u) => u.id === userId)
  if (!user || user.status !== 'active') {
    return { error: errorResponse(401, 'Unauthorized', 'UNAUTHORIZED') }
  }
  if (permission && !hasPermission(ROLE_PERMISSIONS[user.role], permission)) {
    return { error: errorResponse(403, 'Forbidden', 'FORBIDDEN') }
  }
  return { user }
}
