import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Khung xám nhấp nháy giữ chỗ trong lúc tải dữ liệu, giúp bố cục không bị nhảy khi dữ liệu về.',
  ],
  importCode: `import { Skeleton } from '@/components/ui/skeleton'`,
  install: 'pnpm dlx shadcn@latest add skeleton',
  demos: [{ file: 'skeleton/basic', title: 'Giữ chỗ cho một mục danh sách' }],
  notes: [
    'Mô phỏng đúng kích thước nội dung thật (dùng `h-*`, `w-*`, `rounded-full`).',
    'Chỉ hiển thị khi **chưa có dữ liệu** (`isPending`); lúc refetch thì giữ dữ liệu cũ thay vì quay lại skeleton.',
  ],
}
