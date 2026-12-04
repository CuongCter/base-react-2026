import { describe, expect, it } from 'vitest'

import { getSafeRedirect } from './safe-redirect'

describe('getSafeRedirect', () => {
  it('keeps same-origin relative paths', () => {
    expect(getSafeRedirect('/users?page=2')).toBe('/users?page=2')
  })

  it.each([undefined, '', 'users', 'https://evil.com', '//evil.com', '/\\evil.com'])(
    'falls back for unsafe value %j',
    (value) => {
      expect(getSafeRedirect(value)).toBe('/dashboard')
      expect(getSafeRedirect(value, '/home')).toBe('/home')
    },
  )
})
