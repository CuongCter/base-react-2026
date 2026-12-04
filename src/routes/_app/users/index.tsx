import { createFileRoute, stripSearchParams } from '@tanstack/react-router'

import { PERMISSIONS } from '@/config/permissions'
import { requirePermission } from '@/features/auth'
import { usersQueries } from '@/features/users/api/queries'
import { UsersPage } from '@/features/users/components/users-page'
import { USERS_SEARCH_DEFAULTS, usersSearchSchema } from '@/features/users/schemas'

export const Route = createFileRoute('/_app/users/')({
  staticData: { breadcrumb: 'nav.users' },
  validateSearch: usersSearchSchema,
  // Keep URLs clean: drop params equal to their defaults
  search: { middlewares: [stripSearchParams(USERS_SEARCH_DEFAULTS)] },
  loaderDeps: ({ search }) => search,
  beforeLoad: ({ context }) => requirePermission(context.user, PERMISSIONS.users.read),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(usersQueries.list(deps)),
  component: UsersRoute,
})

function UsersRoute() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()

  return (
    <UsersPage
      search={search}
      onSearchChange={(patch) => void navigate({ search: (prev) => ({ ...prev, ...patch }) })}
    />
  )
}
