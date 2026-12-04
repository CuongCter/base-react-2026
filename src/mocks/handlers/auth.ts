import { delay, http, HttpResponse } from 'msw'

import { DEMO_PASSWORD, db } from '../data/db'
import {
  REFRESH_COOKIE,
  apiUrl,
  authenticate,
  createAccessToken,
  errorResponse,
  refreshCookie,
  toAuthUser,
} from '../utils'

export const authHandlers = [
  http.post(apiUrl('/auth/login'), async ({ request }) => {
    await delay()
    const body = (await request.json()) as { email?: string; password?: string }
    const user = db.users.find((u) => u.email.toLowerCase() === body.email?.toLowerCase())

    if (!user || body.password !== DEMO_PASSWORD) {
      return errorResponse(401, 'Invalid email or password', 'INVALID_CREDENTIALS')
    }
    if (user.status !== 'active') {
      return errorResponse(403, 'Account is inactive', 'ACCOUNT_INACTIVE')
    }

    return HttpResponse.json(
      { accessToken: createAccessToken(user.id), user: toAuthUser(user) },
      { headers: { 'Set-Cookie': refreshCookie(user.id) } },
    )
  }),

  http.post(apiUrl('/auth/refresh'), async ({ cookies }) => {
    await delay(150)
    const user = db.users.find((u) => u.id === cookies[REFRESH_COOKIE])
    if (!user || user.status !== 'active') {
      return errorResponse(401, 'Refresh token invalid', 'INVALID_REFRESH_TOKEN')
    }
    return HttpResponse.json({ accessToken: createAccessToken(user.id) })
  }),

  http.get(apiUrl('/auth/me'), async ({ request }) => {
    await delay(150)
    const { user, error } = authenticate(request)
    if (error) return error
    return HttpResponse.json(toAuthUser(user))
  }),

  http.post(apiUrl('/auth/logout'), () => {
    return new HttpResponse(null, { status: 204, headers: { 'Set-Cookie': refreshCookie(null) } })
  }),
]
