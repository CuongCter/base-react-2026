import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { PaginationState, SortingState } from '@tanstack/react-table'
import { useState } from 'react'

import { createDataTableColumnHelper, DataTable } from '@/components/data-table'
import { Badge } from '@/components/ui/badge'

interface Product {
  id: string
  name: string
  stock: number
  status: 'active' | 'archived'
}

// Fake backend: in a real feature this is `productsApi.list(params)`
const ALL_PRODUCTS: Product[] = Array.from({ length: 42 }, (_, i) => ({
  id: `p${i + 1}`,
  name: `Sản phẩm ${String(i + 1).padStart(2, '0')}`,
  stock: (i * 37) % 120,
  status: i % 5 === 0 ? 'archived' : 'active',
}))

async function fetchProducts(pagination: PaginationState, sorting: SortingState) {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const sort = sorting[0]
  const sorted = sort
    ? ALL_PRODUCTS.toSorted((a, b) => {
        const key = sort.id as keyof Product
        const result = String(a[key]).localeCompare(String(b[key]), 'vi', { numeric: true })
        return sort.desc ? -result : result
      })
    : ALL_PRODUCTS
  const start = pagination.pageIndex * pagination.pageSize
  return { items: sorted.slice(start, start + pagination.pageSize), total: sorted.length }
}

// Columns at module scope: stable identity, no re-creation on every render
const columnHelper = createDataTableColumnHelper<Product>()
const columns = columnHelper.columns([
  columnHelper.accessor('name', { header: 'Tên sản phẩm' }),
  columnHelper.accessor('stock', {
    header: 'Tồn kho',
    meta: { className: 'text-right' },
  }),
  columnHelper.accessor('status', {
    header: 'Trạng thái',
    enableSorting: false,
    cell: ({ getValue }) => (
      <Badge variant={getValue() === 'active' ? 'secondary' : 'outline'}>
        {getValue() === 'active' ? 'Đang bán' : 'Lưu trữ'}
      </Badge>
    ),
  }),
])

const EMPTY: Product[] = []

export default function DataTableServerSideDemo() {
  // In real pages this state lives in the URL search params (see the users route)
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 })
  const [sorting, setSorting] = useState<SortingState>([])

  const { data, isPending, isFetching } = useQuery({
    queryKey: ['showcase-products', pagination, sorting],
    queryFn: () => fetchProducts(pagination, sorting),
    placeholderData: keepPreviousData,
  })

  return (
    <div className="w-full">
      <DataTable
        columns={columns}
        data={data?.items ?? EMPTY}
        rowCount={data?.total ?? 0}
        getRowId={(product) => product.id}
        pagination={pagination}
        onPaginationChange={setPagination}
        sorting={sorting}
        onSortingChange={(next) => {
          setSorting(next)
          setPagination((prev) => ({ ...prev, pageIndex: 0 }))
        }}
        isLoading={isPending}
        isFetching={isFetching}
        pageSizeOptions={[5, 10, 20]}
      />
    </div>
  )
}
