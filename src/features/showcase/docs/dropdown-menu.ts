import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Menu thao tác mở từ một nút, thường dùng cho cột "Thao tác" trong bảng và menu người dùng.',
  ],
  importCode: `import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'`,
  install: 'pnpm dlx shadcn@latest add dropdown-menu',
  demos: [{ file: 'dropdown-menu/basic', title: 'Menu thao tác' }],
  props: [
    {
      name: 'DropdownMenuContent.align',
      type: '"start" | "center" | "end"',
      default: '"start"',
      description: 'Căn theo nút mở.',
    },
    {
      name: 'DropdownMenuContent.side',
      type: '"top" | "right" | "bottom" | "left"',
      default: '"bottom"',
      description: 'Hướng mở.',
    },
    {
      name: 'DropdownMenuItem.onSelect',
      type: '(event: Event) => void',
      description: 'Chạy khi chọn bằng chuột hoặc bàn phím.',
    },
    {
      name: 'DropdownMenuItem.variant',
      type: '"default" | "destructive"',
      default: '"default"',
      description: 'Tô đỏ hành động nguy hiểm.',
    },
    { name: 'DropdownMenuItem.disabled', type: 'boolean', description: 'Vô hiệu hoá mục.' },
  ],
  notes: [
    'Nút mở chỉ có icon thì phải có `aria-label`.',
    'Ẩn mục không có quyền bằng `usePermission` thay vì để người dùng bấm rồi báo lỗi 403.',
    'Mở `Dialog`/`AlertDialog` từ một mục: đặt state ở component cha, **không** lồng dialog bên trong menu.',
  ],
}
