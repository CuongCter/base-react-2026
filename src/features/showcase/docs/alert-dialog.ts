import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Hộp thoại xác nhận cho hành động **không thể hoàn tác** (xoá, huỷ đơn). Khác `Dialog`: không đóng khi click ra ngoài, buộc người dùng chọn.',
  ],
  importCode: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'`,
  install: 'pnpm dlx shadcn@latest add alert-dialog',
  demos: [{ file: 'alert-dialog/basic', title: 'Xác nhận xoá' }],
  props: [
    {
      name: 'open / onOpenChange',
      type: 'boolean / (open: boolean) => void',
      description: 'Mở từ bên ngoài (vd. từ menu của một dòng trong bảng).',
    },
    {
      name: 'AlertDialogContent.size',
      type: '"default" | "sm"',
      default: '"default"',
      description: 'Độ rộng hộp thoại.',
    },
    {
      name: 'AlertDialogAction.variant',
      type: 'Button variant',
      default: '"default"',
      description: 'Dùng `"destructive"` cho hành động xoá.',
    },
  ],
  notes: [
    'Nêu rõ **đối tượng** và **hậu quả** trong tiêu đề/mô tả ("Xoá dự án X? ... không thể hoàn tác").',
    'Mở từ `DropdownMenuItem`: lưu bản ghi cần xoá vào state rồi điều khiển `open` (xem `DeleteUserDialog`).',
  ],
}
