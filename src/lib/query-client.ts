import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { i18n } from '@/i18n'

import { ApiError, toApiError } from './api'

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: ApiError
    queryMeta: {
      /** Show a toast when this query fails. Default: false (the UI shows the error inline). */
      errorToast?: boolean
    }
    mutationMeta: {
      /** Disable the global error toast (handle the error yourself). Default: false */
      skipErrorToast?: boolean
    }
  }
}

export function getErrorMessage(error: unknown): string {
  const apiError = toApiError(error)
  if (apiError.isNetworkError) return i18n.t('errors.network')
  if (apiError.isForbidden) return i18n.t('errors.forbidden')
  if (apiError.isUnauthorized) return i18n.t('errors.unauthorized')
  return apiError.message || i18n.t('errors.generic')
}

export function createQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.meta?.errorToast) toast.error(getErrorMessage(error))
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        if (!mutation.meta?.skipErrorToast) toast.error(getErrorMessage(error))
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          // Never retry client errors (4xx): they will fail again
          if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false
          return failureCount < 2
        },
      },
    },
  })
}
