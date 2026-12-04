import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Khung nhóm nội dung liên quan: thẻ thống kê, khối thông tin, form nhỏ. `CardAction` đặt nút ở góc phải header.',
  ],
  importCode: `import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'`,
  install: 'pnpm dlx shadcn@latest add card',
  demos: [{ file: 'card/basic', title: 'Đầy đủ các phần' }],
  props: [
    {
      name: 'size',
      type: '"default" | "sm"',
      default: '"default"',
      description: 'Khoảng cách bên trong card.',
    },
  ],
  notes: [
    'Không lồng card trong card. Muốn chia nhỏ bên trong thì dùng `Separator` hoặc khoảng trắng.',
  ],
}
