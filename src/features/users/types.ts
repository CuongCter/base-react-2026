import type { Role } from '@/config/roles'
import type { SortOrder } from '@/lib/api'

export const USER_STATUSES = ['active', 'inactive'] as const
export type UserStatus = (typeof USER_STATUSES)[number]

export interface User {
  id: string
  name: string
  email: string
  role: Role
  status: UserStatus
  avatarUrl?: string | null
  createdAt: string
}

export const USER_SORT_FIELDS = ['name', 'email', 'role', 'createdAt'] as const
export type UserSortField = (typeof USER_SORT_FIELDS)[number]

export interface UserListParams {
  page: number
  pageSize: number
  q?: string
  role?: Role
  status?: UserStatus
  sortBy?: UserSortField
  sortOrder?: SortOrder
}
