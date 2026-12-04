/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_ENABLE_MOCK?: 'true' | 'false'
  readonly VITE_APP_NAME?: string
  readonly VITE_ENABLE_DEVTOOLS?: 'true' | 'false'
  readonly VITE_ENABLE_SHOWCASE?: 'true' | 'false'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
