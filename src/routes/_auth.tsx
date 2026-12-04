import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'

import { LanguageSwitcher } from '@/components/layout/language-switcher'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { env } from '@/config/env'
import { ensureSession } from '@/features/auth'

/** Layout for guest-only pages (login, forgot password...). */
export const Route = createFileRoute('/_auth')({
  beforeLoad: async () => {
    if (await ensureSession()) throw redirect({ to: '/dashboard', replace: true })
  },
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-muted/40">
      <header className="flex items-center justify-between p-4">
        <span className="font-heading font-semibold">{env.VITE_APP_NAME}</span>
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center p-4 pb-16">
        <Outlet />
      </main>
    </div>
  )
}
