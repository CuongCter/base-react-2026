import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Các thẻ bảng HTML đã được style. Dùng cho dữ liệu tĩnh, ít dòng, không cần phân trang/sắp xếp. Danh sách lấy từ API thì dùng `DataTable`.',
  ],
  importCode: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'`,
  install: 'pnpm dlx shadcn@latest add table',
  demos: [
    {
      file: 'table/basic',
      title: 'Bảng tĩnh có footer',
      description: 'Số liệu căn phải và dùng `tabular-nums` để các chữ số thẳng cột.',
    },
  ],
  notes: [
    'Định dạng số/ngày bằng `formatNumber`, `formatDate` trong `src/lib/format.ts` để theo ngôn ngữ hiện tại.',
  ],
}
