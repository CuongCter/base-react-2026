import { z } from 'zod'

const envSchema = z.object({
  VITE_API_URL: z.string().min(1),
  VITE_ENABLE_MOCK: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
  VITE_APP_NAME: z.string().default('Base Admin'),
  /** TanStack Query/Router devtools (dev server only) */
  VITE_ENABLE_DEVTOOLS: z
    .enum(['true', 'false'])
    .default('true')
    .transform((value) => value === 'true'),
  /** Component showcase at /components (developer documentation) */
  VITE_ENABLE_SHOWCASE: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
})

const parsed = envSchema.safeParse(import.meta.env)

if (!parsed.success) {
  // Fail fast: a misconfigured build should never reach users silently
  throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`)
}

export const env = parsed.data
