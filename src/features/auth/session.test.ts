import { http, HttpResponse } from 'msw'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { server } from '@/mocks/node'
import { apiUrl, createAccessToken } from '@/mocks/utils'

import { ensureSession, setupAuth } from './session'
import { useAuthStore } from './store'

beforeEach(() => {
  setupAuth()
})

describe('ensureSession', () => {
  it('restores the session from the refresh cookie (only once for concurrent calls)', async () => {
    const refresh = vi.fn(() => HttpResponse.json({ accessToken: createAccessToken('u_1') }))
    server.use(http.post(apiUrl('/auth/refresh'), refresh))

    const [first, second] = await Promise.all([ensureSession(), ensureSession()])

    expect(refresh).toHaveBeenCalledTimes(1)
    expect(first?.email).toBe('admin@example.com')
    expect(second).toEqual(first)
    expect(useAuthStore.getState()).toMatchObject({
      status: 'authenticated',
      user: { email: 'admin@example.com' },
    })
  })

  it('marks the user as unauthenticated when there is no valid refresh cookie', async () => {
    const user = await ensureSession()

    expect(user).toBeNull()
    expect(useAuthStore.getState().status).toBe('unauthenticated')
  })

  it('does not call the API again once the status is known', async () => {
    const refresh = vi.fn(() => HttpResponse.json({ message: 'no' }, { status: 401 }))
    server.use(http.post(apiUrl('/auth/refresh'), refresh))

    await ensureSession()
    await ensureSession()

    expect(refresh).toHaveBeenCalledTimes(1)
  })
})
