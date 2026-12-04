import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Hộp thoại modal cho nội dung hoặc form **ngắn** (1–3 trường). Form dài hoặc cần nhìn dữ liệu phía sau thì dùng `Sheet`.',
  ],
  importCode: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'`,
  install: 'pnpm dlx shadcn@latest add dialog',
  demos: [
    {
      file: 'dialog/basic',
      title: 'Dialog có form',
      description: 'Điều khiển `open` để đóng dialog sau khi submit thành công.',
    },
  ],
  props: [
    {
      name: 'open / onOpenChange',
      type: 'boolean / (open: boolean) => void',
      description: 'Điều khiển trạng thái mở (controlled).',
    },
    {
      name: 'DialogContent.showCloseButton',
      type: 'boolean',
      default: 'true',
      description: 'Hiện nút X ở góc.',
    },
    {
      name: 'DialogClose.asChild',
      type: 'boolean',
      description: 'Biến nút bất kỳ thành nút đóng dialog.',
    },
  ],
  notes: [
    '`DialogTitle` là bắt buộc (cho trình đọc màn hình). Nếu không muốn hiển thị thì thêm `className="sr-only"`.',
    'Nội dung form nên tách thành component con và đặt `key` theo bản ghi, để form được reset khi mở lại (xem `UserFormSheet`).',
  ],
}
