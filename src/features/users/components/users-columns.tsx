import { MoreHorizontalIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { createDataTableColumnHelper } from '@/components/data-table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PERMISSIONS } from '@/config/permissions'
import { usePermission } from '@/features/auth'
import { formatDate, getInitials } from '@/lib/format'

import type { User } from '../types'
import { RoleBadge, StatusBadge } from './user-badges'

const columnHelper = createDataTableColumnHelper<User>()

interface UseUsersColumnsOptions {
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}

export function useUsersColumns({ onEdit, onDelete }: UseUsersColumnsOptions) {
  const { t } = useTranslation(['users', 'common'])
  const canUpdate = usePermission(PERMISSIONS.users.update)
  const canDelete = usePermission(PERMISSIONS.users.delete)
  const hasActions = canUpdate || canDelete

  return columnHelper.columns([
    columnHelper.accessor('name', {
      header: t('fields.name'),
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <Avatar className="size-8">
            {row.original.avatarUrl && <AvatarImage src={row.original.avatarUrl} alt="" />}
            <AvatarFallback className="text-xs">{getInitials(row.original.name)}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{row.original.name}</span>
        </div>
      ),
    }),
    columnHelper.accessor('email', {
      header: t('fields.email'),
      cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
    }),
    columnHelper.accessor('role', {
      header: t('fields.role'),
      cell: ({ getValue }) => <RoleBadge role={getValue()} />,
    }),
    columnHelper.accessor('status', {
      header: t('fields.status'),
      enableSorting: false,
      cell: ({ getValue }) => <StatusBadge status={getValue()} />,
    }),
    columnHelper.accessor('createdAt', {
      header: t('fields.createdAt'),
      cell: ({ getValue }) => formatDate(getValue()),
    }),
    ...(hasActions
      ? [
          columnHelper.display({
            id: 'actions',
            header: () => <span className="sr-only">{t('common:table.actions')}</span>,
            meta: { className: 'w-12 text-right' },
            cell: ({ row }) => (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={t('common:actions.openMenu')}
                    data-testid={`user-actions-${row.original.id}`}
                  >
                    <MoreHorizontalIcon />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {canUpdate && (
                    <DropdownMenuItem onSelect={() => onEdit(row.original)}>
                      <PencilIcon />
                      {t('common:actions.edit')}
                    </DropdownMenuItem>
                  )}
                  {canUpdate && canDelete && <DropdownMenuSeparator />}
                  {canDelete && (
                    <DropdownMenuItem variant="destructive" onSelect={() => onDelete(row.original)}>
                      <Trash2Icon />
                      {t('common:actions.delete')}
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            ),
          }),
        ]
      : []),
  ])
}
