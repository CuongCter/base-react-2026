import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: ['Ô nhập nhiều dòng cho ghi chú, mô tả. API giống thẻ `textarea`.'],
  importCode: `import { Textarea } from '@/components/ui/textarea'`,
  install: 'pnpm dlx shadcn@latest add textarea',
  demos: [{ file: 'textarea/basic', title: 'Cơ bản' }],
  props: [
    { name: 'rows', type: 'number', description: 'Số dòng hiển thị ban đầu.' },
    {
      name: '...props',
      type: 'ComponentProps<"textarea">',
      description: 'Mọi thuộc tính của thẻ `textarea`.',
    },
  ],
  notes: [
    'Giới hạn độ dài bằng Zod (`.max(n)`) thay vì chỉ dùng `maxLength` để có thông báo lỗi rõ ràng.',
  ],
}
