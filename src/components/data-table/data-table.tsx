import {
  functionalUpdate,
  useTable,
  type ColumnDef,
  type PaginationState,
  type SortingState,
  type Updater,
} from '@tanstack/react-table'
import { cn } from 'cn'
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import { DataTableColumnHeader } from './data-table-column-header'
import { DataTablePagination } from './data-table-pagination'
import { DEFAULT_PAGE_SIZE_OPTIONS, dataTableFeatures, type DataTableFeatures } from './features'

export interface DataTableProps<TData extends object> {
  // `any` value type: columns hold heterogeneous accessor value types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ReadonlyArray<ColumnDef<DataTableFeatures, TData, any>>
  data: TData[]
  /** Total number of rows on the server (for page count) */
  rowCount: number
  pagination: PaginationState
  onPaginationChange: (pagination: PaginationState) => void
  sorting: SortingState
  onSortingChange: (sorting: SortingState) => void
  getRowId?: (row: TData) => string
  isLoading?: boolean
  /** Dims the rows while a new page is being fetched */
  isFetching?: boolean
  pageSizeOptions?: readonly number[]
}

/**
 * Server-driven table: pagination & sorting state is controlled by the caller
 * (typically synced with URL search params) and processed by the backend.
 */
export function DataTable<TData extends object>({
  columns,
  data,
  rowCount,
  pagination,
  onPaginationChange,
  sorting,
  onSortingChange,
  getRowId,
  isLoading = false,
  isFetching = false,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
}: DataTableProps<TData>) {
  // Table instances/columns are mutable objects with stable identities; opt out of the
  // React Compiler so header/row reads always reflect the latest state.
  'use no memo'
  const { t } = useTranslation()

  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    rowCount,
    getRowId: getRowId ? (row) => getRowId(row) : undefined,
    state: { pagination, sorting },
    onPaginationChange: (updater: Updater<PaginationState>) =>
      onPaginationChange(functionalUpdate(updater, pagination)),
    onSortingChange: (updater: Updater<SortingState>) =>
      onSortingChange(functionalUpdate(updater, sorting)),
    manualPagination: true,
    manualSorting: true,
    enableMultiSort: false,
  })

  const headerGroups = table.getHeaderGroups()
  const rows = table.getRowModel().rows
  const columnCount = table.getAllLeafColumns().length

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted/50">
            {headerGroups.map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const { column } = header
                  const title = column.columnDef.header
                  return (
                    <TableHead key={header.id} className={column.columnDef.meta?.className}>
                      {header.isPlaceholder ? null : typeof title === 'string' ? (
                        <DataTableColumnHeader
                          title={title}
                          canSort={column.getCanSort()}
                          sorted={column.getIsSorted()}
                          onToggle={column.getToggleSortingHandler()}
                        />
                      ) : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className={cn(isFetching && !isLoading && 'opacity-60 transition-opacity')}>
            {isLoading ? (
              Array.from({ length: Math.min(pagination.pageSize, 10) }, (_, i) => (
                <TableRow key={`skeleton-${i}`}>
                  {Array.from({ length: columnCount }, (_, j) => (
                    <TableCell key={j}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : rows.length ? (
              rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getAllCells().map((cell) => (
                    <TableCell key={cell.id} className={cell.column.columnDef.meta?.className}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columnCount} className="h-24 text-center text-muted-foreground">
                  {t('table.noResults')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination
        pageIndex={pagination.pageIndex}
        pageSize={pagination.pageSize}
        rowCount={rowCount}
        pageSizeOptions={pageSizeOptions}
        onPageIndexChange={(pageIndex) => table.setPageIndex(pageIndex)}
        onPageSizeChange={(pageSize) => table.setPageSize(pageSize)}
      />
    </div>
  )
}
