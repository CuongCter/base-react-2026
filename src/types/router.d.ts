import '@tanstack/react-router'

import type { ParseKeys } from 'i18next'

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    /** i18n key (namespace "common") shown in the header breadcrumb for this route. */
    breadcrumb?: ParseKeys<'common'>
  }
}
