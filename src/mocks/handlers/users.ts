import { delay, http, HttpResponse } from 'msw'

import { PERMISSIONS } from '@/config/permissions'
import type { User, UserFormValues } from '@/features/users'

import { db } from '../data/db'
import { apiUrl, authenticate, errorResponse } from '../utils'

const SORTABLE = new Set<keyof User>(['name', 'email', 'role', 'createdAt'])

export const usersHandlers = [
  http.get(apiUrl('/users'), async ({ request }) => {
    await delay()
    const { error } = authenticate(request, PERMISSIONS.users.read)
    if (error) return error

    const params = new URL(request.url).searchParams
    const page = Math.max(1, Number(params.get('page') ?? 1))
    const pageSize = Math.max(1, Number(params.get('pageSize') ?? 10))
    const q = params.get('q')?.toLowerCase().trim()
    const role = params.get('role')
    const status = params.get('status')
    const sortBy = params.get('sortBy') as keyof User | null
    const sortOrder = params.get('sortOrder') === 'desc' ? -1 : 1

    let items = db.users.filter(
      (u) =>
        (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) &&
        (!role || u.role === role) &&
        (!status || u.status === status),
    )

    if (sortBy && SORTABLE.has(sortBy)) {
      items = items.toSorted(
        (a, b) => String(a[sortBy]).localeCompare(String(b[sortBy]), 'vi') * sortOrder,
      )
    } else {
      // Default: newest first
      items = items.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt))
    }

    const start = (page - 1) * pageSize
    return HttpResponse.json({
      items: items.slice(start, start + pageSize),
      total: items.length,
      page,
      pageSize,
    })
  }),

  http.get(apiUrl('/users/:id'), async ({ request, params }) => {
    await delay()
    const { error } = authenticate(request, PERMISSIONS.users.read)
    if (error) return error
    const user = db.users.find((u) => u.id === params.id)
    return user ? HttpResponse.json(user) : errorResponse(404, 'User not found', 'NOT_FOUND')
  }),

  http.post(apiUrl('/users'), async ({ request }) => {
    await delay()
    const { error } = authenticate(request, PERMISSIONS.users.create)
    if (error) return error

    const input = (await request.json()) as UserFormValues
    if (db.users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) {
      return errorResponse(409, 'Email already exists', 'EMAIL_TAKEN')
    }
    const user: User = { ...input, id: `u_${db.nextId++}`, createdAt: new Date().toISOString() }
    db.users.push(user)
    return HttpResponse.json(user, { status: 201 })
  }),

  http.patch(apiUrl('/users/:id'), async ({ request, params }) => {
    await delay()
    const { error } = authenticate(request, PERMISSIONS.users.update)
    if (error) return error

    const input = (await request.json()) as Partial<UserFormValues>
    const index = db.users.findIndex((u) => u.id === params.id)
    const current = db.users[index]
    if (!current) return errorResponse(404, 'User not found', 'NOT_FOUND')

    if (
      input.email &&
      db.users.some(
        (u) => u.id !== current.id && u.email.toLowerCase() === input.email?.toLowerCase(),
      )
    ) {
      return errorResponse(409, 'Email already exists', 'EMAIL_TAKEN')
    }
    const updated: User = { ...current, ...input }
    db.users[index] = updated
    return HttpResponse.json(updated)
  }),

  http.delete(apiUrl('/users/:id'), async ({ request, params }) => {
    await delay()
    const { user: me, error } = authenticate(request, PERMISSIONS.users.delete)
    if (error) return error
    if (me.id === params.id) return errorResponse(400, 'You cannot delete yourself', 'SELF_DELETE')

    const before = db.users.length
    db.users = db.users.filter((u) => u.id !== params.id)
    if (db.users.length === before) return errorResponse(404, 'User not found', 'NOT_FOUND')
    return new HttpResponse(null, { status: 204 })
  }),
]
