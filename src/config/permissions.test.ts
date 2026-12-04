import { describe, expect, it } from 'vitest'

import { PERMISSIONS, WILDCARD_PERMISSION, hasPermission } from './permissions'

const { users } = PERMISSIONS

describe('hasPermission', () => {
  it('allows when nothing is required', () => {
    expect(hasPermission([], undefined)).toBe(true)
    expect(hasPermission(undefined, [])).toBe(true)
  })

  it('denies when the user has no permissions', () => {
    expect(hasPermission(undefined, users.read)).toBe(false)
    expect(hasPermission([], users.read)).toBe(false)
  })

  it('checks a single permission', () => {
    expect(hasPermission([users.read], users.read)).toBe(true)
    expect(hasPermission([users.read], users.delete)).toBe(false)
  })

  it('requires every permission in "all" mode (default)', () => {
    expect(hasPermission([users.read, users.update], [users.read, users.update])).toBe(true)
    expect(hasPermission([users.read], [users.read, users.update])).toBe(false)
  })

  it('requires at least one permission in "any" mode', () => {
    expect(hasPermission([users.read], [users.read, users.update], 'any')).toBe(true)
    expect(hasPermission([users.create], [users.read, users.update], 'any')).toBe(false)
  })

  it('grants everything with the wildcard', () => {
    expect(hasPermission([WILDCARD_PERMISSION], [users.delete, users.create])).toBe(true)
  })
})
