import { QueryClientProvider } from '@tanstack/react-query'
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import type { ComponentType } from 'react'
import { describe, expect, it } from 'vitest'

import { TooltipProvider } from '@/components/ui/tooltip'
import { createTestQueryClient } from '@/test/utils'

import { loadComponentDoc, showcaseFiles } from './loader'
import { SHOWCASE_ENTRIES } from './registry'

/** Demos may use router links, queries and tooltips: render them inside the real providers. */
async function renderDemo(Demo: ComponentType) {
  const rootRoute = createRootRoute({
    component: () => (
      <div data-testid="demo-root">
        <Demo />
      </div>
    ),
    errorComponent: ({ error }) => <div data-testid="demo-error">{String(error)}</div>,
  })
  const router = createRouter({ routeTree: rootRoute, history: createMemoryHistory() })

  const view = render(
    <QueryClientProvider client={createTestQueryClient()}>
      <TooltipProvider>
        <RouterProvider router={router} />
      </TooltipProvider>
    </QueryClientProvider>,
  )
  await screen.findByTestId(/^demo-(root|error)$/)
  expect(screen.queryByTestId('demo-error')).toBeNull()
  view.unmount()
}

describe('component showcase', () => {
  it('has unique slugs', () => {
    const slugs = SHOWCASE_ENTRIES.map((entry) => entry.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('has a doc file for every entry and no orphan doc/demo files', async () => {
    const docs = await Promise.all(SHOWCASE_ENTRIES.map((e) => loadComponentDoc(e.slug)))
    const missing = SHOWCASE_ENTRIES.filter((_, i) => !docs[i]).map((e) => e.slug)
    expect(missing).toEqual([])

    const referencedDemos = new Set(
      docs.flatMap((d) => d?.demos.map((demo) => `./demos/${demo.file}.tsx`) ?? []),
    )
    expect(showcaseFiles.demos.filter((file) => !referencedDemos.has(file))).toEqual([])

    const registeredDocs = new Set(SHOWCASE_ENTRIES.map((e) => `./docs/${e.slug}.ts`))
    expect(showcaseFiles.docs.filter((file) => !registeredDocs.has(file))).toEqual([])
  })

  it.each(SHOWCASE_ENTRIES.map((entry) => entry.slug))(
    'renders every demo of "%s"',
    async (slug) => {
      const data = await loadComponentDoc(slug)
      expect(data?.demos.length).toBeGreaterThan(0)
      for (const demo of data?.demos ?? []) {
        expect(demo.source).toContain('export default function')
        await renderDemo(demo.Component)
      }
    },
  )

  it('returns null for an unknown component', async () => {
    expect(await loadComponentDoc('does-not-exist')).toBeNull()
  })
})
