import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

import type { RouterContext } from '@/app/router'
import { env } from '@/config/env'

const Devtools =
  import.meta.env.DEV && env.VITE_ENABLE_DEVTOOLS
    ? lazy(() => import('@/app/devtools'))
    : () => null

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <Outlet />
      <Suspense>
        <Devtools />
      </Suspense>
    </>
  )
}
