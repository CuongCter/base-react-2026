import { api, type Paginated } from '@/lib/api'

import type { UserFormValues } from '../schemas'
import type { User, UserListParams } from '../types'

export const usersApi = {
  list: (params: UserListParams) =>
    api.get<Paginated<User>>('/users', { params }).then((r) => r.data),

  get: (id: string) => api.get<User>(`/users/${id}`).then((r) => r.data),

  create: (input: UserFormValues) => api.post<User>('/users', input).then((r) => r.data),

  update: (id: string, input: Partial<UserFormValues>) =>
    api.patch<User>(`/users/${id}`, input).then((r) => r.data),

  remove: (id: string) => api.delete<void>(`/users/${id}`).then(() => undefined),
}
