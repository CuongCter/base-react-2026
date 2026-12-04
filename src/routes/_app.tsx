import { Outlet, createFileRoute, redirect, useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'

import { FullPageSpinner } from '@/components/common/full-page-spinner'
import { AppHeader } from '@/components/layout/app-header'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { ensureSession, useAuth, useAuthStore } from '@/features/auth'

/** Protected layout: every child route requires an authenticated user. */
export const Route = createFileRoute('/_app')({
  beforeLoad: async ({ location }) => {
    const user = await ensureSession()
    if (!user) {
      // After an explicit logout, don't send the next user back to this page
      const { sessionEndReason } = useAuthStore.getState()
      throw redirect({
        to: '/login',
        search: sessionEndReason === 'logout' ? {} : { redirect: location.href },
        replace: true,
      })
    }
    // Available as `context.user` in every child route (e.g. for permission checks)
    return { user }
  },
  component: AppLayout,
})

function readSidebarCookie() {
  return !document.cookie.split('; ').includes('sidebar_state=false')
}

function AppLayout() {
  const { status } = useAuth()
  const router = useRouter()

  // Session lost while on the page (refresh token expired, revoked...):
  // re-run the route guards, `beforeLoad` above redirects to /login.
  useEffect(() => {
    if (status === 'unauthenticated') void router.invalidate()
  }, [status, router])

  if (status !== 'authenticated') return <FullPageSpinner />

  return (
    <SidebarProvider defaultOpen={readSidebarCookie()}>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex flex-1 flex-col p-4 md:p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
