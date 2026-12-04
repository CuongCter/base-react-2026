import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    '`DataTable` là bảng dữ liệu dùng chung của dự án, dựng trên **TanStack Table v9**. Phân trang và sắp xếp do **backend** xử lý: bảng chỉ hiển thị trang hiện tại, còn state (`pagination`, `sorting`) do component cha điều khiển.',
    'Trong trang thật, state này nằm trên URL search params để chia sẻ link và giữ được khi reload. Xem ví dụ đầy đủ ở `routes/_app/users/index.tsx` + `features/users/components/users-page.tsx`.',
  ],
  importCode: `import { createDataTableColumnHelper, DataTable } from '@/components/data-table'
import type { PaginationState, SortingState } from '@tanstack/react-table'`,
  demos: [
    {
      file: 'data-table/server-side',
      title: 'Phân trang và sắp xếp phía server',
      description:
        'Click tiêu đề cột để sắp xếp; đổi số dòng mỗi trang. Dữ liệu cũ được giữ (`keepPreviousData`) và làm mờ trong lúc tải trang mới.',
    },
  ],
  props: [
    {
      name: 'columns',
      type: 'ColumnDef[]',
      description:
        'Tạo bằng `createDataTableColumnHelper<T>()` rồi `helper.columns([...])`. Header là chuỗi sẽ tự có nút sắp xếp.',
    },
    {
      name: 'data',
      type: 'T[]',
      description:
        'Các dòng của trang hiện tại. Fallback rỗng phải là hằng số ổn định (vd. `const EMPTY: T[] = []`).',
    },
    {
      name: 'rowCount',
      type: 'number',
      description: 'Tổng số bản ghi trên server, dùng để tính số trang.',
    },
    {
      name: 'pagination / onPaginationChange',
      type: 'PaginationState / (next) => void',
      description: '`{ pageIndex, pageSize }`; `pageIndex` bắt đầu từ 0.',
    },
    {
      name: 'sorting / onSortingChange',
      type: 'SortingState / (next) => void',
      description: 'Mảng `[{ id, desc }]` (tối đa 1 phần tử, không hỗ trợ multi-sort).',
    },
    {
      name: 'getRowId',
      type: '(row: T) => string',
      description: 'Khoá ổn định cho mỗi dòng, nên truyền id từ backend.',
    },
    {
      name: 'isLoading',
      type: 'boolean',
      default: 'false',
      description: 'Hiện skeleton (lần tải đầu).',
    },
    {
      name: 'isFetching',
      type: 'boolean',
      default: 'false',
      description: 'Làm mờ dữ liệu đang hiển thị khi tải trang mới.',
    },
    {
      name: 'pageSizeOptions',
      type: 'readonly number[]',
      default: '[10, 20, 50]',
      description: 'Lựa chọn số dòng mỗi trang.',
    },
    {
      name: 'meta.className (column)',
      type: 'string',
      description: 'Class áp cho cả `th` và `td` của cột, vd. căn phải số.',
    },
  ],
  notes: [
    'Khai báo `columns` ở module scope; nếu cột phụ thuộc vào `t()` hoặc quyền thì tạo trong một hook (xem `useUsersColumns`).',
    'Đưa **mọi** tham số ảnh hưởng tới kết quả (trang, sắp xếp, bộ lọc) vào `queryKey` của TanStack Query.',
    'Khi đổi bộ lọc hoặc sắp xếp, đưa về trang 1.',
    '`DataTable` dùng chỉ thị `"use no memo"` để bỏ qua React Compiler, vì instance của TanStack Table là object mutable. Nếu tự viết bảng khác bằng `useTable`, hãy làm tương tự hoặc truyền giá trị state xuống component con qua props.',
  ],
}
