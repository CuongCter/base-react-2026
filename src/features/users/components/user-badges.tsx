import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import type { Role } from '@/config/roles'

import type { UserStatus } from '../types'

const ROLE_VARIANT = {
  admin: 'default',
  editor: 'secondary',
  viewer: 'outline',
} as const satisfies Record<Role, 'default' | 'secondary' | 'outline'>

export function RoleBadge({ role }: { role: Role }) {
  const { t } = useTranslation('users')
  return <Badge variant={ROLE_VARIANT[role]}>{t(`roles.${role}`)}</Badge>
}

export function StatusBadge({ status }: { status: UserStatus }) {
  const { t } = useTranslation('users')
  return (
    <Badge variant="outline" className="gap-1.5">
      <span
        className={
          status === 'active'
            ? 'size-1.5 rounded-full bg-emerald-500'
            : 'size-1.5 rounded-full bg-muted-foreground'
        }
      />
      {t(`statuses.${status}`)}
    </Badge>
  )
}
