import type { ComponentType } from 'react'

import { findShowcaseEntry } from './registry'
import type { ComponentDoc, DemoDoc, ShowcaseEntry } from './types'

// Lazy maps: each file becomes its own chunk, loaded only when its page is opened
const docModules = import.meta.glob<{ doc: ComponentDoc }>('./docs/*.ts')
const demoModules = import.meta.glob<{ default: ComponentType }>('./demos/**/*.tsx')
// Raw source of the same demo files: the code shown is exactly the code rendered
const demoSources = import.meta.glob<string>('./demos/**/*.tsx', {
  query: '?raw',
  import: 'default',
})

export interface LoadedDemo extends DemoDoc {
  Component: ComponentType
  source: string
}

export interface LoadedComponentDoc {
  entry: ShowcaseEntry
  doc: ComponentDoc
  demos: LoadedDemo[]
}

export async function loadComponentDoc(slug: string): Promise<LoadedComponentDoc | null> {
  const entry = findShowcaseEntry(slug)
  const loadDoc = docModules[`./docs/${slug}.ts`]
  if (!entry || !loadDoc) return null

  const { doc } = await loadDoc()
  const demos = await Promise.all(
    doc.demos.map(async (demo) => {
      const path = `./demos/${demo.file}.tsx`
      const loadComponent = demoModules[path]
      const loadSource = demoSources[path]
      if (!loadComponent || !loadSource) throw new Error(`Showcase demo not found: ${path}`)
      const [module, source] = await Promise.all([loadComponent(), loadSource()])
      return { ...demo, Component: module.default, source }
    }),
  )
  return { entry, doc, demos }
}

/** For tests: every doc / demo file present on disk. */
export const showcaseFiles = {
  docs: Object.keys(docModules),
  demos: Object.keys(demoModules),
}
