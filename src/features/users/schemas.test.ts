import { describe, expect, it } from 'vitest'

import { userFormSchema, usersSearchSchema } from './schemas'

describe('usersSearchSchema', () => {
  it('applies defaults', () => {
    expect(usersSearchSchema.parse({})).toEqual({ page: 1, pageSize: 10 })
  })

  it('falls back on invalid values instead of throwing (hand-edited URLs)', () => {
    expect(
      usersSearchSchema.parse({ page: -3, pageSize: 999, role: 'root', sortBy: 'password' }),
    ).toEqual({ page: 1, pageSize: 10 })
  })

  it('keeps valid values', () => {
    const search = {
      page: 3,
      pageSize: 20,
      q: 'an',
      role: 'editor',
      status: 'active',
      sortBy: 'name',
      sortOrder: 'desc',
    }
    expect(usersSearchSchema.parse(search)).toEqual(search)
  })
})

describe('userFormSchema', () => {
  it('trims and validates the name', () => {
    const result = userFormSchema.safeParse({
      name: ' A ',
      email: 'a@b.co',
      role: 'viewer',
      status: 'active',
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe('At least 2 characters')
  })
})
