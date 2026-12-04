/**
 * Single source of truth for permission strings.
 * Format: `<resource>.<action>`. The backend must use the same strings.
 */
export const PERMISSIONS = {
  dashboard: {
    view: 'dashboard.view',
  },
  users: {
    read: 'users.read',
    create: 'users.create',
    update: 'users.update',
    delete: 'users.delete',
  },
} as const

type ValuesOf<T> = T[keyof T]
export type Permission = ValuesOf<{
  [K in keyof typeof PERMISSIONS]: ValuesOf<(typeof PERMISSIONS)[K]>
}>

/** Grants every permission (super admin). */
export const WILDCARD_PERMISSION = '*'

export type PermissionCheck = Permission | readonly Permission[]
export type PermissionMode = 'all' | 'any'

export function hasPermission(
  granted: readonly string[] | undefined,
  required: PermissionCheck | undefined,
  mode: PermissionMode = 'all',
): boolean {
  const list: readonly Permission[] =
    required === undefined ? [] : typeof required === 'string' ? [required] : required
  if (list.length === 0) return true
  if (!granted?.length) return false
  if (granted.includes(WILDCARD_PERMISSION)) return true

  return mode === 'all'
    ? list.every((p) => granted.includes(p))
    : list.some((p) => granted.includes(p))
}
