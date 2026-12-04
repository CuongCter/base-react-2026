import { redirect } from '@tanstack/react-router'

import { hasPermission, type PermissionCheck, type PermissionMode } from '@/config/permissions'

import type { AuthUser } from './types'

/**
 * Use in a route's `beforeLoad` under the protected layout:
 *
 * beforeLoad: ({ context }) => requirePermission(context.user, PERMISSIONS.users.read)
 */
export function requirePermission(
  user: AuthUser,
  required: PermissionCheck,
  mode: PermissionMode = 'all',
) {
  if (!hasPermission(user.permissions, required, mode)) {
    throw redirect({ to: '/forbidden', replace: true })
  }
}
