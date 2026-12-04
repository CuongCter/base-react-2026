import { defineConfig, mergeConfig } from 'vitest/config'

import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      environmentOptions: {
        // Same origin as VITE_API_URL in .env.test, so requests skip CORS preflight
        jsdom: { url: 'http://localhost:3000' },
      },
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
      css: false,
      restoreMocks: true,
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          'src/**/*.{test,spec}.{ts,tsx}',
          'src/routeTree.gen.ts',
          'src/components/ui/**',
          'src/mocks/**',
          'src/test/**',
          'src/main.tsx',
        ],
      },
    },
  }),
)
