import { Link } from '@tanstack/react-router'
import { FileQuestionIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'

import { StatusPage } from './status-page'

export function NotFound() {
  const { t } = useTranslation()
  return (
    <StatusPage
      icon={FileQuestionIcon}
      code="404"
      title={t('errors.notFoundTitle')}
      description={t('errors.notFoundDescription')}
    >
      <Button asChild>
        <Link to="/">{t('actions.goHome')}</Link>
      </Button>
    </StatusPage>
  )
}
