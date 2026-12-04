import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Panel trượt từ cạnh màn hình. Trong dự án dùng cho form tạo/sửa (xem `UserFormSheet`) và bộ lọc nâng cao.',
  ],
  importCode: `import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'`,
  install: 'pnpm dlx shadcn@latest add sheet',
  demos: [{ file: 'sheet/basic', title: 'Các hướng mở' }],
  props: [
    {
      name: 'open / onOpenChange',
      type: 'boolean / (open: boolean) => void',
      description: 'Điều khiển trạng thái mở.',
    },
    {
      name: 'SheetContent.side',
      type: '"top" | "right" | "bottom" | "left"',
      default: '"right"',
      description: 'Cạnh trượt ra.',
    },
    {
      name: 'SheetContent.showCloseButton',
      type: 'boolean',
      default: 'true',
      description: 'Hiện nút X.',
    },
  ],
  notes: [
    'Độ rộng mặc định nhỏ; form nên đặt `className="sm:max-w-md"` trở lên.',
    'Nội dung dài: cho phần form `overflow-y-auto` và giữ `SheetFooter` cố định ở đáy.',
  ],
}
