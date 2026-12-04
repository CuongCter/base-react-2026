import { useTranslation } from 'react-i18next'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

import type { LoadedDemo } from '../loader'
import { CodeBlock } from './code-block'
import { InlineMarkdown } from './inline-markdown'

export function DemoBlock({ demo }: { demo: LoadedDemo }) {
  const { t } = useTranslation('showcase')
  const { Component } = demo

  return (
    <section className="flex flex-col gap-3" aria-labelledby={`demo-${demo.file}`}>
      <div className="space-y-1">
        <h3 id={`demo-${demo.file}`} className="font-medium">
          {demo.title}
        </h3>
        {demo.description && (
          <p className="text-sm text-muted-foreground">
            <InlineMarkdown text={demo.description} />
          </p>
        )}
      </div>
      <Tabs defaultValue="preview">
        <TabsList>
          <TabsTrigger value="preview">{t('tabs.preview')}</TabsTrigger>
          <TabsTrigger value="code">{t('tabs.code')}</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <div
            className="flex min-h-40 flex-wrap items-center justify-center gap-4 rounded-lg border bg-background p-6 md:p-10"
            data-testid={`demo-preview-${demo.file}`}
          >
            <Component />
          </div>
        </TabsContent>
        <TabsContent value="code">
          <CodeBlock code={demo.source} />
        </TabsContent>
      </Tabs>
    </section>
  )
}
