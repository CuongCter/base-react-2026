import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './i18n'
import './styles/globals.css'

import { App } from './app/app'
import { env } from './config/env'
import { setupAuth } from './features/auth'

async function enableMocking() {
  if (!env.VITE_ENABLE_MOCK) return
  const { worker } = await import('./mocks/browser')
  await worker.start({ onUnhandledFrame: 'bypass', quiet: true })
}

setupAuth()

void enableMocking().then(() => {
  const root = document.getElementById('root')
  if (!root) throw new Error('Root element #root not found')
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
