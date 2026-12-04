import {
  createColumnHelper,
  metaHelper,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
} from '@tanstack/react-table'

export interface DataTableColumnMeta {
  /** Applied to both <th> and <td> of the column */
  className?: string
}

/**
 * Features shared by every server-driven table in the app.
 * Pagination and sorting are handled by the backend (manual mode).
 */
export const dataTableFeatures = tableFeatures({
  rowPaginationFeature,
  rowSortingFeature,
  columnMeta: metaHelper<DataTableColumnMeta>(),
})

export type DataTableFeatures = typeof dataTableFeatures

export function createDataTableColumnHelper<TData extends object>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

export const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const
