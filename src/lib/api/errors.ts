import { isAxiosError } from 'axios'

import type { ApiErrorBody } from './types'

/** Normalized error thrown by every API call. */
export class ApiError extends Error {
  readonly status: number
  readonly code?: string
  readonly fieldErrors?: Record<string, string[]>

  constructor(
    message: string,
    options: { status: number; code?: string; fieldErrors?: Record<string, string[]> },
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = options.status
    this.code = options.code
    this.fieldErrors = options.fieldErrors
  }

  get isUnauthorized() {
    return this.status === 401
  }

  get isForbidden() {
    return this.status === 403
  }

  get isNetworkError() {
    return this.status === 0
  }
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (isAxiosError<ApiErrorBody>(error)) {
    const status = error.response?.status ?? 0
    const body = error.response?.data
    return new ApiError(body?.message ?? error.message, {
      status,
      code: body?.code ?? error.code,
      fieldErrors: body?.errors,
    })
  }

  if (error instanceof Error) return new ApiError(error.message, { status: -1 })
  return new ApiError('Unknown error', { status: -1 })
}
