import { Link } from '@tanstack/react-router'
import { SearchIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Input } from '@/components/ui/input'

import { SHOWCASE_ENTRIES } from '../registry'
import { SHOWCASE_CATEGORIES } from '../types'

/** Secondary navigation listing every documented component, grouped by category. */
export function ShowcaseNav() {
  const { t } = useTranslation('showcase')
  const [query, setQuery] = useState('')
  const keyword = query.trim().toLowerCase()

  const groups = SHOWCASE_CATEGORIES.map((category) => ({
    category,
    entries: SHOWCASE_ENTRIES.filter(
      (entry) =>
        entry.category === category && (!keyword || entry.name.toLowerCase().includes(keyword)),
    ),
  })).filter((group) => group.entries.length > 0)

  return (
    <nav className="flex flex-col gap-4" aria-label={t('title')}>
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('searchPlaceholder')}
          aria-label={t('searchPlaceholder')}
          className="pl-8"
        />
      </div>
      {groups.length === 0 && (
        <p className="px-2 text-sm text-muted-foreground">{t('noResults')}</p>
      )}
      {groups.map((group) => (
        <div key={group.category} className="flex flex-col gap-0.5">
          <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">
            {t(`categories.${group.category}`)}
          </p>
          {group.entries.map((entry) => (
            <Link
              key={entry.slug}
              to="/components/$slug"
              params={{ slug: entry.slug }}
              className="rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted"
              activeProps={{ className: 'bg-muted font-medium' }}
            >
              {entry.name}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
}
