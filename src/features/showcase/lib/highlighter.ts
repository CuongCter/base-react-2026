import type { HighlighterCore } from 'shiki/core'

export type CodeLang = 'tsx' | 'bash'

let highlighterPromise: Promise<HighlighterCore> | null = null

/** Shiki with only the languages/themes we need and the JS regex engine (no WASM). */
function getHighlighter() {
  highlighterPromise ??= Promise.all([
    import('shiki/core'),
    import('shiki/engine/javascript'),
  ]).then(([{ createHighlighterCore }, { createJavaScriptRegexEngine }]) =>
    createHighlighterCore({
      themes: [import('shiki/themes/github-light.mjs'), import('shiki/themes/github-dark.mjs')],
      langs: [import('shiki/langs/tsx.mjs'), import('shiki/langs/bash.mjs')],
      engine: createJavaScriptRegexEngine(),
    }),
  )
  return highlighterPromise
}

/** Returns HTML with both light and dark colors as CSS variables (see globals.css). */
export async function highlightCode(code: string, lang: CodeLang) {
  const highlighter = await getHighlighter()
  return highlighter.codeToHtml(code, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
  })
}
