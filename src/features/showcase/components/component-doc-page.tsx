import { Link } from '@tanstack/react-router'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

import type { LoadedComponentDoc } from '../loader'
import { SHOWCASE_ENTRIES } from '../registry'
import { CodeBlock } from './code-block'
import { DemoBlock } from './demo-block'
import { InlineMarkdown } from './inline-markdown'
import { PropsTable } from './props-table'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function ComponentDocPage({ data }: { data: LoadedComponentDoc }) {
  const { t } = useTranslation('showcase')
  const { entry, doc, demos } = data

  const index = SHOWCASE_ENTRIES.findIndex((e) => e.slug === entry.slug)
  const previous = SHOWCASE_ENTRIES[index - 1]
  const next = SHOWCASE_ENTRIES[index + 1]

  return (
    <article className="flex max-w-4xl flex-col gap-10">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{t(`categories.${entry.category}`)}</Badge>
          <Badge variant={entry.source === 'app' ? 'secondary' : 'outline'}>
            {t(`source.${entry.source}`)}
          </Badge>
        </div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">{entry.name}</h1>
        <p className="text-lg text-muted-foreground">{entry.summary}</p>
        {doc.description.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed">
            <InlineMarkdown text={paragraph} />
          </p>
        ))}
      </header>

      <Section title={t('sections.import')}>
        <CodeBlock code={doc.importCode} />
      </Section>

      {doc.install && (
        <Section title={t('sections.install')}>
          <CodeBlock code={doc.install} lang="bash" />
        </Section>
      )}

      <Section title={t('sections.examples')}>
        <div className="flex flex-col gap-10">
          {demos.map((demo) => (
            <DemoBlock key={demo.file} demo={demo} />
          ))}
        </div>
      </Section>

      {doc.props && doc.props.length > 0 && (
        <Section title={t('sections.props')}>
          <PropsTable props={doc.props} />
        </Section>
      )}

      {doc.notes && doc.notes.length > 0 && (
        <Section title={t('sections.notes')}>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
            {doc.notes.map((note) => (
              <li key={note}>
                <InlineMarkdown text={note} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Separator />
      <nav className="flex justify-between gap-4" aria-label="Pagination">
        {previous ? (
          <Button variant="outline" asChild>
            <Link to="/components/$slug" params={{ slug: previous.slug }}>
              <ChevronLeftIcon />
              {previous.name}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button variant="outline" asChild>
            <Link to="/components/$slug" params={{ slug: next.slug }}>
              {next.name}
              <ChevronRightIcon />
            </Link>
          </Button>
        )}
      </nav>
    </article>
  )
}
