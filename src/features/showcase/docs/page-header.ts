import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Tiêu đề chuẩn cho mỗi trang: `h1`, mô tả và cụm nút thao tác bên phải (tự xuống dòng trên màn hình hẹp).',
  ],
  importCode: `import { PageHeader } from '@/components/common/page-header'`,
  demos: [{ file: 'page-header/basic', title: 'Có nút thao tác' }],
  props: [
    { name: 'title', type: 'string', description: 'Tiêu đề trang (render `h1`).' },
    { name: 'description', type: 'string', description: 'Mô tả ngắn.' },
    {
      name: 'actions',
      type: 'ReactNode',
      description: 'Các nút thao tác; bọc bằng `<Can>` nếu cần phân quyền.',
    },
  ],
  notes: ['Mỗi trang chỉ có một `h1`: dùng `PageHeader` ở đầu trang và không thêm `h1` khác.'],
}
