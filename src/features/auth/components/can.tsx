import type { ReactNode } from 'react'

import type { PermissionCheck, PermissionMode } from '@/config/permissions'

import { usePermission } from '../hooks/use-permission'

interface CanProps {
  permission: PermissionCheck
  /** "all" (default): every permission is required. "any": at least one. */
  mode?: PermissionMode
  children: ReactNode
  fallback?: ReactNode
}

/** Renders children only when the current user has the permission(s). */
export function Can({ permission, mode = 'all', children, fallback = null }: CanProps) {
  return usePermission(permission, mode) ? children : fallback
}
