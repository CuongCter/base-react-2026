import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, beforeEach } from 'vitest'

import { useAuthStore } from '@/features/auth/store'
import { i18n } from '@/i18n'
import { resetDb } from '@/mocks/data/db'
import { server } from '@/mocks/node'

// jsdom does not implement matchMedia (used by theme & sidebar hooks)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  }),
})

// jsdom does not implement scrolling (used by the router's scroll restoration)
window.scrollTo = () => undefined

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))

beforeEach(async () => {
  // Deterministic language for assertions
  await i18n.changeLanguage('en')
})

afterEach(() => {
  cleanup()
  server.resetHandlers()
  resetDb()
  useAuthStore.setState({ status: 'idle', user: null, accessToken: null, sessionEndReason: null })
})

afterAll(() => server.close())
