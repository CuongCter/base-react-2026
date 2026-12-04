import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { useRouter, type ErrorComponentProps } from '@tanstack/react-router'
import { TriangleAlertIcon } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { getErrorMessage } from '@/lib/query-client'

import { StatusPage } from './status-page'

/** Route-level error boundary UI (router `errorComponent`). */
export function ErrorFallback({ error }: ErrorComponentProps) {
  const { t } = useTranslation()
  const router = useRouter()
  const queryErrorResetBoundary = useQueryErrorResetBoundary()

  useEffect(() => {
    // Allow queries that threw to refetch when the route is retried
    queryErrorResetBoundary.reset()
  }, [queryErrorResetBoundary])

  return (
    <StatusPage
      icon={TriangleAlertIcon}
      title={t('errors.errorTitle')}
      description={getErrorMessage(error)}
    >
      <Button onClick={() => void router.invalidate()}>{t('actions.retry')}</Button>
    </StatusPage>
  )
}
