import { SearchIcon, XIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ROLES, type Role } from '@/config/roles'
import { useDebouncedCallback } from '@/hooks/use-debounced-callback'

import type { UsersSearch } from '../schemas'
import { USER_STATUSES, type UserStatus } from '../types'

const ALL = 'all'

interface UsersToolbarProps {
  search: UsersSearch
  onSearchChange: (patch: Partial<UsersSearch>) => void
}

export function UsersToolbar({ search, onSearchChange }: UsersToolbarProps) {
  const { t } = useTranslation(['users', 'common'])
  const [keyword, setKeyword] = useState(search.q ?? '')
  const [prevQ, setPrevQ] = useState(search.q)

  // Keep the input in sync when `q` changes from outside (e.g. reset, back button)
  if (search.q !== prevQ) {
    setPrevQ(search.q)
    setKeyword(search.q ?? '')
  }

  const commitKeyword = useDebouncedCallback((value: string) => {
    onSearchChange({ q: value.trim() || undefined, page: 1 })
  }, 400)

  const hasFilters = Boolean(search.q ?? search.role ?? search.status)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative w-full sm:w-72">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={keyword}
          onChange={(event) => {
            setKeyword(event.target.value)
            commitKeyword(event.target.value)
          }}
          placeholder={t('searchPlaceholder')}
          aria-label={t('common:actions.search')}
          className="pl-8"
        />
      </div>
      <Select
        value={search.role ?? ALL}
        onValueChange={(value) =>
          onSearchChange({ role: value === ALL ? undefined : (value as Role), page: 1 })
        }
      >
        <SelectTrigger className="w-40" aria-label={t('fields.role')}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>
            {t('fields.role')}: {t('common:table.all')}
          </SelectItem>
          {ROLES.map((role) => (
            <SelectItem key={role} value={role}>
              {t(`roles.${role}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={search.status ?? ALL}
        onValueChange={(value) =>
          onSearchChange({ status: value === ALL ? undefined : (value as UserStatus), page: 1 })
        }
      >
        <SelectTrigger className="w-44" aria-label={t('fields.status')}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>
            {t('fields.status')}: {t('common:table.all')}
          </SelectItem>
          {USER_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {t(`statuses.${status}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hasFilters && (
        <Button
          variant="ghost"
          onClick={() =>
            onSearchChange({ q: undefined, role: undefined, status: undefined, page: 1 })
          }
        >
          {t('common:actions.reset')}
          <XIcon />
        </Button>
      )}
    </div>
  )
}
