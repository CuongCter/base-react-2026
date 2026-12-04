import { createFileRoute, notFound } from '@tanstack/react-router'

import { ComponentDocPage } from '@/features/showcase/components/component-doc-page'
import { loadComponentDoc } from '@/features/showcase/loader'

export const Route = createFileRoute('/_app/components/$slug')({
  loader: async ({ params }) => {
    const data = await loadComponentDoc(params.slug)
    if (!data) throw notFound()
    // `crumb` is picked up by the header breadcrumb
    return { crumb: data.entry.name, data }
  },
  component: ComponentDocRoute,
})

function ComponentDocRoute() {
  const { data } = Route.useLoaderData()
  // Remount per component so demo state (open dialogs, tabs...) resets
  return <ComponentDocPage key={data.entry.slug} data={data} />
}
