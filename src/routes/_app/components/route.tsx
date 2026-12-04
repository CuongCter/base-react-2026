import { Outlet, createFileRoute, notFound } from '@tanstack/react-router'

import { env } from '@/config/env'
import { ShowcaseNav } from '@/features/showcase/components/showcase-nav'

/** Component showcase (developer docs). Disabled with VITE_ENABLE_SHOWCASE=false. */
export const Route = createFileRoute('/_app/components')({
  staticData: { breadcrumb: 'nav.components' },
  beforeLoad: () => {
    if (!env.VITE_ENABLE_SHOWCASE) throw notFound()
  },
  component: ShowcaseLayout,
})

function ShowcaseLayout() {
  return (
    <div className="flex gap-10">
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-20 max-h-[calc(100svh-6rem)] overflow-y-auto pb-6">
          <ShowcaseNav />
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
