/** Standard paginated list response returned by the backend. */
export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export type SortOrder = 'asc' | 'desc'

/** Standard error body returned by the backend. */
export interface ApiErrorBody {
  message?: string
  code?: string
  /** Field-level validation errors, keyed by field name */
  errors?: Record<string, string[]>
}
