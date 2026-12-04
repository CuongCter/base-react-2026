import { createFileRoute } from '@tanstack/react-router'

import { ShowcaseOverview } from '@/features/showcase/components/showcase-overview'

export const Route = createFileRoute('/_app/components/')({
  component: ShowcaseOverview,
})
