import { useSuspenseQuery } from '@tanstack/react-query'
import { ShieldCheckIcon, UserCheckIcon, UserXIcon, UsersIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ROLES } from '@/config/roles'
import { useCurrentUser } from '@/features/auth'
import { formatDate, formatNumber } from '@/lib/format'

import { dashboardQueries } from '../api/dashboard-api'
import { StatCard } from './stat-card'

export function DashboardPage() {
  const { t } = useTranslation(['dashboard', 'users'])
  const user = useCurrentUser()
  // Data is preloaded by the route loader, so this never suspends on navigation
  const { data: stats } = useSuspenseQuery(dashboardQueries.stats())

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t('welcome', { name: user.name })} description={t('description')} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('stats.totalUsers')} value={stats.totalUsers} icon={UsersIcon} />
        <StatCard label={t('stats.activeUsers')} value={stats.activeUsers} icon={UserCheckIcon} />
        <StatCard label={t('stats.inactiveUsers')} value={stats.inactiveUsers} icon={UserXIcon} />
        <StatCard label={t('stats.admins')} value={stats.byRole.admin} icon={ShieldCheckIcon} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('byRole')}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {ROLES.map((role) => {
              const count = stats.byRole[role]
              const percent = stats.totalUsers ? Math.round((count / stats.totalUsers) * 100) : 0
              return (
                <div key={role} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-sm">
                    <span>{t(`users:roles.${role}`)}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {formatNumber(count)} · {percent}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t('recentUsers')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col divide-y">
              {stats.recentUsers.map((recent) => (
                <li key={recent.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div className="flex flex-col">
                    <span className="font-medium">{recent.name}</span>
                    <span className="text-muted-foreground">{recent.email}</span>
                  </div>
                  <span className="text-muted-foreground">{formatDate(recent.createdAt)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
