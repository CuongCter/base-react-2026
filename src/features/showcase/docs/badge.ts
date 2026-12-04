import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Nhãn nhỏ hiển thị trạng thái, vai trò hoặc phân loại. Badge không phải nút bấm; nếu cần bấm được hãy dùng `Button size="xs"`.',
  ],
  importCode: `import { Badge } from '@/components/ui/badge'`,
  install: 'pnpm dlx shadcn@latest add badge',
  demos: [
    { file: 'badge/variants', title: 'Biến thể', description: 'Có thể đặt icon lucide bên trong.' },
  ],
  props: [
    {
      name: 'variant',
      type: '"default" | "secondary" | "outline" | "destructive" | "ghost" | "link"',
      default: '"default"',
      description: 'Kiểu hiển thị.',
    },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description: 'Render phần tử con (vd. `Link`) với style của Badge.',
    },
  ],
  notes: [
    'Gom logic chọn màu theo trạng thái vào một component riêng (xem `RoleBadge`, `StatusBadge` trong `features/users/components/user-badges.tsx`) để dùng thống nhất.',
    'Không chỉ dựa vào màu để truyền tải ý nghĩa: luôn có chữ hoặc icon đi kèm.',
  ],
}
