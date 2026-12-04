import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Trạng thái trống: danh sách chưa có dữ liệu hoặc tìm kiếm không có kết quả. Nên kèm hướng dẫn hoặc nút hành động tiếp theo.',
  ],
  importCode: `import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'`,
  install: 'pnpm dlx shadcn@latest add empty',
  demos: [{ file: 'empty/basic', title: 'Chưa có dữ liệu' }],
  props: [
    {
      name: 'EmptyMedia.variant',
      type: '"default" | "icon"',
      default: '"default"',
      description: '`icon` đặt icon trong ô nền tròn.',
    },
  ],
  notes: ['Phân biệt "chưa có dữ liệu" (gợi ý tạo mới) và "không có kết quả" (gợi ý xoá bộ lọc).'],
}
