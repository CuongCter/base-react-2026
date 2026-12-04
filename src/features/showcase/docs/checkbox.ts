import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Chọn/bỏ chọn một mục hoặc chọn nhiều mục trong danh sách. Thay đổi chỉ có hiệu lực khi submit form; nếu muốn có hiệu lực ngay thì dùng `Switch`.',
  ],
  importCode: `import { Checkbox } from '@/components/ui/checkbox'`,
  install: 'pnpm dlx shadcn@latest add checkbox',
  demos: [
    {
      file: 'checkbox/basic',
      title: 'Chọn nhiều',
      description:
        '`onCheckedChange` trả về `boolean | "indeterminate"`, nên so sánh `checked === true`.',
    },
  ],
  props: [
    {
      name: 'checked / onCheckedChange',
      type: 'boolean | "indeterminate" / (checked) => void',
      description: 'Điều khiển trạng thái.',
    },
    { name: 'defaultChecked', type: 'boolean', description: 'Trạng thái ban đầu (uncontrolled).' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Vô hiệu hoá.' },
  ],
  notes: ['Luôn có `Label` gắn với checkbox qua `id`/`htmlFor` để click vào chữ cũng chọn được.'],
}
