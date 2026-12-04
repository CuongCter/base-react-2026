import { keepPreviousData, queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'

import type { Paginated } from '@/lib/api'

import type { UserFormValues } from '../schemas'
import type { User, UserListParams } from '../types'
import { usersApi } from './users-api'

/** Hierarchical query keys: invalidate `usersKeys.all` to refresh everything about users. */
export const usersKeys = {
  all: ['users'] as const,
  lists: () => [...usersKeys.all, 'list'] as const,
  list: (params: UserListParams) => [...usersKeys.lists(), params] as const,
  details: () => [...usersKeys.all, 'detail'] as const,
  detail: (id: string) => [...usersKeys.details(), id] as const,
}

export const usersQueries = {
  list: (params: UserListParams) =>
    queryOptions({
      queryKey: usersKeys.list(params),
      queryFn: () => usersApi.list(params),
      placeholderData: keepPreviousData,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: usersKeys.detail(id),
      queryFn: () => usersApi.get(id),
    }),
}

export function useCreateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: usersApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: usersKeys.all }),
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<UserFormValues> }) =>
      usersApi.update(id, input),
    onSuccess: (user) => {
      queryClient.setQueryData(usersKeys.detail(user.id), user)
      return queryClient.invalidateQueries({ queryKey: usersKeys.lists() })
    },
  })
}

/** Optimistically removes the user from every cached list, rolls back on error. */
export function useDeleteUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (user: User) => usersApi.remove(user.id),
    onMutate: async (user) => {
      await queryClient.cancelQueries({ queryKey: usersKeys.lists() })
      const snapshots = queryClient.getQueriesData<Paginated<User>>({ queryKey: usersKeys.lists() })
      queryClient.setQueriesData<Paginated<User>>({ queryKey: usersKeys.lists() }, (old) =>
        old
          ? { ...old, items: old.items.filter((u) => u.id !== user.id), total: old.total - 1 }
          : old,
      )
      return { snapshots }
    },
    onError: (_error, _user, context) => {
      context?.snapshots.forEach(([key, data]) => queryClient.setQueryData(key, data))
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: usersKeys.all }),
  })
}
