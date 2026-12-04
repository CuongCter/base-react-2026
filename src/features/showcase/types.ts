export const SHOWCASE_CATEGORIES = [
  'actions',
  'forms',
  'dataDisplay',
  'feedback',
  'overlay',
  'navigation',
  'layout',
  'access',
] as const

export type ShowcaseCategory = (typeof SHOWCASE_CATEGORIES)[number]

/** Lightweight metadata, always loaded (sub-navigation, overview, breadcrumb). */
export interface ShowcaseEntry {
  slug: string
  name: string
  category: ShowcaseCategory
  /** "ui": shadcn/ui primitive in src/components/ui, "app": component written for this base */
  source: 'ui' | 'app'
  summary: string
}

export interface DemoDoc {
  /** Path of the demo file without extension, relative to `demos/` (e.g. "button/variants") */
  file: string
  title: string
  description?: string
}

export interface PropDoc {
  name: string
  type: string
  default?: string
  description: string
}

/** Full documentation, lazy-loaded per component. Text supports `inline code`. */
export interface ComponentDoc {
  description: string[]
  importCode: string
  /** Shell command to (re)install the component, if any */
  install?: string
  demos: DemoDoc[]
  props?: PropDoc[]
  notes?: string[]
}
