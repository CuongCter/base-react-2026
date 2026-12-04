import { hasPermission, type PermissionCheck, type PermissionMode } from '@/config/permissions'

import { useAuthStore } from '../store'

export function usePermission(required: PermissionCheck | undefined, mode: PermissionMode = 'all') {
  const permissions = useAuthStore((state) => state.user?.permissions)
  return hasPermission(permissions, required, mode)
}

/** Returns a checker, handy when testing many permissions (e.g. filtering a menu). */
export function usePermissionChecker() {
  const permissions = useAuthStore((state) => state.user?.permissions)
  return (required: PermissionCheck | undefined, mode: PermissionMode = 'all') =>
    hasPermission(permissions, required, mode)
}
