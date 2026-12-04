import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Windows: normalize the drive letter (d:\ vs D:\). A lowercase drive letter makes Vite/Vitest
// resolve the same file under two ids (duplicated modules, unresolved CSS assets).
const root = process.cwd().replace(/^[a-z](?=:)/, (drive) => drive.toUpperCase())

// https://vite.dev/config/
export default defineConfig({
  root,
  plugins: [
    // Must come before the React plugin
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      routesDirectory: './src/routes',
      generatedRouteTree: './src/routeTree.gen.ts',
      routeFileIgnorePattern: '\\.(test|spec)\\.tsx?$',
    }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    rolldownOptions: {
      output: {
        // Long-term caching: rarely-changing vendors get their own chunks.
        // Do not add a catch-all node_modules group, it would pull lazy-only deps
        // (msw, react-hook-form...) into the initial download.
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
            {
              name: 'vendor-tanstack',
              test: /[\\/]node_modules[\\/]@tanstack[\\/](react-router|router-core|history|react-query|query-core|react-store|store)[\\/]/,
            },
            {
              name: 'vendor-i18n',
              test: /[\\/]node_modules[\\/](i18next|react-i18next|i18next-[^\\/]+)[\\/]/,
            },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
})
