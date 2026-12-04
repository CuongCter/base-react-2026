import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { z } from 'zod'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { env } from '@/config/env'
import { LoginForm } from '@/features/auth/components/login-form'
import { getSafeRedirect } from '@/lib/safe-redirect'

const loginSearchSchema = z.object({
  redirect: z.string().optional().catch(undefined),
})

export const Route = createFileRoute('/_auth/login')({
  validateSearch: loginSearchSchema,
  component: LoginPage,
})

const DEMO_ACCOUNTS = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'editor@example.com', role: 'editor' },
  { email: 'viewer@example.com', role: 'viewer' },
] as const

function LoginPage() {
  const { t } = useTranslation(['auth', 'users'])
  const router = useRouter()
  const { redirect } = Route.useSearch()

  const onSuccess = async () => {
    toast.success(t('login.success'))
    await router.navigate({ href: getSafeRedirect(redirect), replace: true })
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl">{t('login.title')}</CardTitle>
        <CardDescription>{t('login.description')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <LoginForm onSuccess={onSuccess} />
        {env.VITE_ENABLE_MOCK && (
          <div className="rounded-lg border border-dashed p-3 text-xs text-muted-foreground">
            <p className="mb-1.5 font-medium text-foreground">{t('login.demoAccounts')}</p>
            <ul className="space-y-0.5">
              {DEMO_ACCOUNTS.map((account) => (
                <li key={account.email}>
                  <code>{account.email}</code> / <code>Password@123</code> ·{' '}
                  {t(`users:roles.${account.role}`)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
