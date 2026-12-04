import { z } from 'zod'

import { DEFAULT_PAGE_SIZE_OPTIONS } from '@/components/data-table/features'
import { ROLES } from '@/config/roles'
import { zMessage } from '@/i18n'

import { USER_SORT_FIELDS, USER_STATUSES } from './types'

export const userFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: zMessage('validation.minLength', { count: 2 }) })
    .max(100, { error: zMessage('validation.maxLength', { count: 100 }) }),
  email: z.email({ error: zMessage('validation.email') }),
  role: z.enum(ROLES),
  status: z.enum(USER_STATUSES),
})

export type UserFormValues = z.infer<typeof userFormSchema>

export const USERS_SEARCH_DEFAULTS = {
  page: 1,
  pageSize: 10,
} as const

/** URL search params of the users list (validated by the router). */
export const usersSearchSchema = z.object({
  page: z
    .number()
    .int()
    .min(1)
    .default(USERS_SEARCH_DEFAULTS.page)
    .catch(USERS_SEARCH_DEFAULTS.page),
  pageSize: z
    .number()
    .int()
    .refine((value) => (DEFAULT_PAGE_SIZE_OPTIONS as readonly number[]).includes(value))
    .default(USERS_SEARCH_DEFAULTS.pageSize)
    .catch(USERS_SEARCH_DEFAULTS.pageSize),
  q: z.string().trim().optional().catch(undefined),
  role: z.enum(ROLES).optional().catch(undefined),
  status: z.enum(USER_STATUSES).optional().catch(undefined),
  sortBy: z.enum(USER_SORT_FIELDS).optional().catch(undefined),
  sortOrder: z.enum(['asc', 'desc']).optional().catch(undefined),
})

export type UsersSearch = z.infer<typeof usersSearchSchema>
