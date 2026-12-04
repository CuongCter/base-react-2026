import { http, HttpResponse } from 'msw'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { server } from '@/mocks/node'
import { apiUrl } from '@/mocks/utils'

import { api, registerAuthHandlers } from './client'
import { ApiError } from './errors'

let token: string | null = 'expired'

function setup({ refreshFails = false } = {}) {
  const refreshAccessToken = vi.fn(async () => {
    await new Promise((resolve) => setTimeout(resolve, 20))
    if (refreshFails) throw new Error('refresh failed')
    token = 'fresh'
    return token
  })
  const onSessionExpired = vi.fn()
  registerAuthHandlers({ getAccessToken: () => token, refreshAccessToken, onSessionExpired })

  server.use(
    http.get(apiUrl('/protected'), ({ request }) =>
      request.headers.get('Authorization') === 'Bearer fresh'
        ? HttpResponse.json({ ok: true })
        : HttpResponse.json({ message: 'Unauthorized' }, { status: 401 }),
    ),
  )
  return { refreshAccessToken, onSessionExpired }
}

afterEach(() => {
  token = 'expired'
})

describe('api client', () => {
  it('attaches the access token', async () => {
    token = 'fresh'
    setup()
    const response = await api.get<{ ok: boolean }>('/protected')
    expect(response.data.ok).toBe(true)
  })

  it('refreshes once for concurrent 401s, then replays every request', async () => {
    const { refreshAccessToken } = setup()

    const results = await Promise.all([
      api.get('/protected'),
      api.get('/protected'),
      api.get('/protected'),
    ])

    expect(refreshAccessToken).toHaveBeenCalledTimes(1)
    expect(results.map((r) => r.status)).toEqual([200, 200, 200])
  })

  it('expires the session when the refresh fails', async () => {
    const { onSessionExpired } = setup({ refreshFails: true })

    const error = await api.get('/protected').catch((e: unknown) => e)

    expect(error).toBeInstanceOf(ApiError)
    expect((error as ApiError).status).toBe(401)
    expect(onSessionExpired).toHaveBeenCalledTimes(1)
  })

  it('normalizes server errors into ApiError', async () => {
    setup()
    server.use(
      http.get(apiUrl('/boom'), () =>
        HttpResponse.json(
          { message: 'Validation failed', code: 'VALIDATION', errors: { email: ['taken'] } },
          { status: 422 },
        ),
      ),
    )

    const error = (await api.get('/boom').catch((e: unknown) => e)) as ApiError

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({
      status: 422,
      message: 'Validation failed',
      code: 'VALIDATION',
      fieldErrors: { email: ['taken'] },
    })
  })
})
