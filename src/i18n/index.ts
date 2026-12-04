import i18n, { type ParseKeys, type TOptions } from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import { z } from 'zod'
import zodEn from 'zod/v4/locales/en.js'
import zodVi from 'zod/v4/locales/vi.js'

import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  defaultNS,
  resources,
  type Language,
} from './resources'

const zodLocales = { vi: zodVi, en: zodEn } satisfies Record<Language, () => unknown>

export const LANGUAGE_STORAGE_KEY = 'lang'

export function isLanguage(value: string | undefined): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language)
}

function syncLanguageSideEffects(lng: string) {
  const language = isLanguage(lng) ? lng : DEFAULT_LANGUAGE
  document.documentElement.lang = language
  // Built-in Zod messages (e.g. "Invalid input") follow the UI language
  z.config(zodLocales[language]())
}

i18n.on('languageChanged', syncLanguageSideEffects)

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    defaultNS,
    ns: Object.keys(resources.vi),
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ['localStorage'],
    },
    react: { useSuspense: false },
  })

/**
 * Lazily-translated Zod error message: resolved in the current UI language at validation time.
 *
 * @example z.string().min(2, { error: zMessage('validation.minLength', { count: 2 }) })
 */
export function zMessage(key: ParseKeys<'common'>, options: TOptions = {}) {
  return () => i18n.t(key, options)
}

export { i18n }
export type { Language }
