import { delay, http, HttpResponse } from 'msw'

import { PERMISSIONS } from '@/config/permissions'
import { ROLES, type Role } from '@/config/roles'
import type { DashboardStats } from '@/features/dashboard'

import { db } from '../data/db'
import { apiUrl, authenticate } from '../utils'

export const dashboardHandlers = [
  http.get(apiUrl('/dashboard/stats'), async ({ request }) => {
    await delay()
    const { error } = authenticate(request, PERMISSIONS.dashboard.view)
    if (error) return error

    const byRole = Object.fromEntries(
      ROLES.map((role) => [role, db.users.filter((u) => u.role === role).length]),
    ) as Record<Role, number>
    const activeUsers = db.users.filter((u) => u.status === 'active').length

    return HttpResponse.json<DashboardStats>({
      totalUsers: db.users.length,
      activeUsers,
      inactiveUsers: db.users.length - activeUsers,
      byRole,
      recentUsers: db.users.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5),
    })
  }),
]
