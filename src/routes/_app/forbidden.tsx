import { Link, createFileRoute } from '@tanstack/react-router'
import { ShieldXIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { StatusPage } from '@/components/common/status-page'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/_app/forbidden')({
  component: ForbiddenPage,
})

function ForbiddenPage() {
  const { t } = useTranslation()
  return (
    <StatusPage
      icon={ShieldXIcon}
      code="403"
      title={t('errors.forbiddenTitle')}
      description={t('errors.forbiddenDescription')}
    >
      <Button asChild variant="outline">
        <Link to="/">{t('actions.goHome')}</Link>
      </Button>
    </StatusPage>
  )
}
