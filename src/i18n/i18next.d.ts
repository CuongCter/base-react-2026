import 'i18next'

import type { defaultNS, resources } from './resources'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS
    // Vietnamese is the source of truth for keys; English must mirror it
    resources: (typeof resources)['vi']
  }
}
