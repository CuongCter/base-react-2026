import { createFileRoute } from '@tanstack/react-router'

import { PERMISSIONS } from '@/config/permissions'
import { requirePermission } from '@/features/auth'
import { dashboardQueries } from '@/features/dashboard/api/dashboard-api'
import { DashboardPage } from '@/features/dashboard/components/dashboard-page'

export const Route = createFileRoute('/_app/dashboard')({
  staticData: { breadcrumb: 'nav.dashboard' },
  beforeLoad: ({ context }) => requirePermission(context.user, PERMISSIONS.dashboard.view),
  loader: ({ context }) => context.queryClient.ensureQueryData(dashboardQueries.stats()),
  component: DashboardPage,
})
