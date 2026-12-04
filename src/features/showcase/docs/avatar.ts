import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Ảnh đại diện. Nếu ảnh lỗi hoặc không có, `AvatarFallback` hiển thị thay thế (thường là chữ viết tắt).',
  ],
  importCode: `import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/format'`,
  install: 'pnpm dlx shadcn@latest add avatar',
  demos: [
    {
      file: 'avatar/basic',
      title: 'Kích thước, fallback và nhóm',
      description: '`getInitials("Nguyễn Văn An")` trả về `"NA"`.',
    },
  ],
  props: [
    {
      name: 'size',
      type: '"sm" | "default" | "lg"',
      default: '"default"',
      description: 'Kích thước.',
    },
    {
      name: 'AvatarImage.alt',
      type: 'string',
      description: 'Mô tả ảnh; để rỗng nếu tên đã hiển thị ngay cạnh.',
    },
  ],
  notes: [
    'Chỉ render `AvatarImage` khi có URL (`{user.avatarUrl && <AvatarImage ... />}`) để tránh request lỗi.',
  ],
}
