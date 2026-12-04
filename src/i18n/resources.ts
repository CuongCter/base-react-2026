import enAuth from './locales/en/auth.json'
import enCommon from './locales/en/common.json'
import enDashboard from './locales/en/dashboard.json'
import enShowcase from './locales/en/showcase.json'
import enUsers from './locales/en/users.json'
import viAuth from './locales/vi/auth.json'
import viCommon from './locales/vi/common.json'
import viDashboard from './locales/vi/dashboard.json'
import viShowcase from './locales/vi/showcase.json'
import viUsers from './locales/vi/users.json'

export const resources = {
  vi: {
    common: viCommon,
    auth: viAuth,
    users: viUsers,
    dashboard: viDashboard,
    showcase: viShowcase,
  },
  en: {
    common: enCommon,
    auth: enAuth,
    users: enUsers,
    dashboard: enDashboard,
    showcase: enShowcase,
  },
} as const

export const defaultNS = 'common'

export const SUPPORTED_LANGUAGES = ['vi', 'en'] as const
export type Language = (typeof SUPPORTED_LANGUAGES)[number]
export const DEFAULT_LANGUAGE: Language = 'vi'
