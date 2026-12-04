import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Thông báo nằm cố định trong trang, dùng cho thông tin cần người dùng chú ý lâu hơn một toast (cảnh báo cấu hình, lỗi tải dữ liệu một khối).',
  ],
  importCode: `import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'`,
  install: 'pnpm dlx shadcn@latest add alert',
  demos: [
    {
      file: 'alert/variants',
      title: 'Biến thể',
      description: 'Icon lucide đặt đầu tiên sẽ tự căn chỉnh.',
    },
  ],
  props: [
    {
      name: 'variant',
      type: '"default" | "destructive"',
      default: '"default"',
      description: 'Kiểu hiển thị.',
    },
  ],
  notes: [
    'Alert có `role="alert"`: trình đọc màn hình sẽ đọc ngay khi xuất hiện, nên đừng lạm dụng.',
  ],
}
