import { z } from 'zod'

import { zMessage } from '@/i18n'

export const loginSchema = z.object({
  email: z.email({ error: zMessage('validation.email') }),
  password: z.string().min(1, { error: zMessage('validation.required') }),
})

export type LoginInput = z.infer<typeof loginSchema>
