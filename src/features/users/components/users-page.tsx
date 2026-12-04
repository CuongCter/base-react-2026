import { useQuery } from '@tanstack/react-query'
import type { PaginationState, SortingState } from '@tanstack/react-table'
import { PlusIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/common/page-header'
import { DataTable } from '@/components/data-table'
import { Button } from '@/components/ui/button'
import { PERMISSIONS } from '@/config/permissions'
import { Can } from '@/features/auth'

import { usersQueries } from '../api/queries'
import type { UsersSearch } from '../schemas'
import { USER_SORT_FIELDS, type User, type UserSortField } from '../types'
import { DeleteUserDialog } from './delete-user-dialog'
import { UserFormSheet } from './user-form-sheet'
import { useUsersColumns } from './users-columns'
import { UsersToolbar } from './users-toolbar'

interface UsersPageProps {
  search: UsersSearch
  onSearchChange: (patch: Partial<UsersSearch>) => void
}

const EMPTY_USERS: User[] = []

function isSortField(id: string): id is UserSortField {
  return (USER_SORT_FIELDS as readonly string[]).includes(id)
}

export function UsersPage({ search, onSearchChange }: UsersPageProps) {
  const { t } = useTranslation('users')
  const [formState, setFormState] = useState<{ open: boolean; user: User | null }>({
    open: false,
    user: null,
  })
  const [userToDelete, setUserToDelete] = useState<User | null>(null)

  const { data, isPending, isFetching } = useQuery(usersQueries.list(search))

  const columns = useUsersColumns({
    onEdit: (user) => setFormState({ open: true, user }),
    onDelete: setUserToDelete,
  })

  // URL search params <-> table state
  const pagination: PaginationState = { pageIndex: search.page - 1, pageSize: search.pageSize }
  const sorting: SortingState = search.sortBy
    ? [{ id: search.sortBy, desc: search.sortOrder === 'desc' }]
    : []

  const onPaginationChange = (next: PaginationState) =>
    onSearchChange({
      // Changing the page size goes back to the first page
      page: next.pageSize !== search.pageSize ? 1 : next.pageIndex + 1,
      pageSize: next.pageSize,
    })

  const onSortingChange = (next: SortingState) => {
    const first = next[0]
    onSearchChange({
      sortBy: first && isSortField(first.id) ? first.id : undefined,
      sortOrder: first ? (first.desc ? 'desc' : 'asc') : undefined,
      page: 1,
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={t('title')}
        description={t('description')}
        actions={
          <Can permission={PERMISSIONS.users.create}>
            <Button onClick={() => setFormState({ open: true, user: null })}>
              <PlusIcon />
              {t('createTitle')}
            </Button>
          </Can>
        }
      />
      <UsersToolbar search={search} onSearchChange={onSearchChange} />
      <DataTable
        columns={columns}
        data={data?.items ?? EMPTY_USERS}
        rowCount={data?.total ?? 0}
        getRowId={(user) => user.id}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
        sorting={sorting}
        onSortingChange={onSortingChange}
        isLoading={isPending}
        isFetching={isFetching}
      />
      <UserFormSheet
        open={formState.open}
        user={formState.user}
        onOpenChange={(open) => setFormState((prev) => ({ ...prev, open }))}
      />
      <DeleteUserDialog
        user={userToDelete}
        onOpenChange={(open) => !open && setUserToDelete(null)}
      />
    </div>
  )
}
