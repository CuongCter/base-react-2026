import { queryOptions } from '@tanstack/react-query'

import type { Role } from '@/config/roles'
import type { User } from '@/features/users'
import { api } from '@/lib/api'

export interface DashboardStats {
  totalUsers: number
  activeUsers: number
  inactiveUsers: number
  byRole: Record<Role, number>
  recentUsers: User[]
}

export const dashboardApi = {
  stats: () => api.get<DashboardStats>('/dashboard/stats').then((r) => r.data),
}

export const dashboardQueries = {
  stats: () =>
    queryOptions({
      queryKey: ['dashboard', 'stats'],
      queryFn: dashboardApi.stats,
    }),
}
