import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Công tắc bật/tắt **có hiệu lực ngay** (vd. bật thông báo). Trong form chỉ áp dụng khi submit thì dùng `Checkbox`.',
  ],
  importCode: `import { Switch } from '@/components/ui/switch'`,
  install: 'pnpm dlx shadcn@latest add switch',
  demos: [{ file: 'switch/basic', title: 'Cơ bản' }],
  props: [
    {
      name: 'checked / onCheckedChange',
      type: 'boolean / (checked: boolean) => void',
      description: 'Điều khiển trạng thái.',
    },
    { name: 'size', type: '"sm" | "default"', default: '"default"', description: 'Kích thước.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Vô hiệu hoá.' },
  ],
  notes: [
    'Nếu việc bật/tắt gọi API, cập nhật lạc quan (optimistic) và hoàn tác khi lỗi để công tắc phản hồi tức thì.',
  ],
}
