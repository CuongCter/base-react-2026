import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/common/page-header'
import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

import { SHOWCASE_ENTRIES } from '../registry'
import { SHOWCASE_CATEGORIES } from '../types'

export function ShowcaseOverview() {
  const { t } = useTranslation('showcase')

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={t('title')} description={t('description')} />
      {t('docsLanguage') && <p className="text-sm text-muted-foreground">{t('docsLanguage')}</p>}
      {SHOWCASE_CATEGORIES.map((category) => {
        const entries = SHOWCASE_ENTRIES.filter((entry) => entry.category === category)
        if (entries.length === 0) return null
        return (
          <section key={category} className="flex flex-col gap-3">
            <h2 className="font-heading text-lg font-semibold">{t(`categories.${category}`)}</h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {entries.map((entry) => (
                <Link
                  key={entry.slug}
                  to="/components/$slug"
                  params={{ slug: entry.slug }}
                  className="rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <Card className="h-full transition-colors hover:bg-muted/50">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle>{entry.name}</CardTitle>
                        <Badge variant={entry.source === 'app' ? 'secondary' : 'outline'}>
                          {t(`source.${entry.source}`)}
                        </Badge>
                      </div>
                      <CardDescription>{entry.summary}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
