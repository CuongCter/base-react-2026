import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: ['Chuyển giữa các nhóm nội dung cùng cấp trong một trang (vd. các mục cài đặt).'],
  importCode: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'`,
  install: 'pnpm dlx shadcn@latest add tabs',
  demos: [
    { file: 'tabs/basic', title: 'Cơ bản' },
    {
      file: 'tabs/line',
      title: 'Kiểu gạch chân',
      description: '`variant="line"` trên `TabsList`, hợp làm bộ lọc nhanh phía trên bảng.',
    },
  ],
  props: [
    {
      name: 'value / onValueChange',
      type: 'string / (value: string) => void',
      description: 'Điều khiển tab đang chọn.',
    },
    { name: 'defaultValue', type: 'string', description: 'Tab ban đầu (uncontrolled).' },
    {
      name: 'orientation',
      type: '"horizontal" | "vertical"',
      default: '"horizontal"',
      description: 'Hướng danh sách tab.',
    },
    {
      name: 'TabsList.variant',
      type: '"default" | "line"',
      default: '"default"',
      description: 'Kiểu hiển thị.',
    },
  ],
  notes: [
    'Nếu muốn giữ tab khi reload hoặc chia sẻ link, lưu tab vào search params của route (`validateSearch`) thay vì state.',
  ],
}
