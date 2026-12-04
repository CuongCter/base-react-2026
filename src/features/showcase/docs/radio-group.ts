import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Chọn đúng một mục trong nhóm ít lựa chọn (2–5) và muốn người dùng thấy hết các lựa chọn. Nhiều hơn thì dùng `Select`.',
  ],
  importCode: `import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'`,
  install: 'pnpm dlx shadcn@latest add radio-group',
  demos: [{ file: 'radio-group/basic', title: 'Cơ bản' }],
  props: [
    {
      name: 'value / onValueChange',
      type: 'string / (value: string) => void',
      description: 'Điều khiển giá trị.',
    },
    { name: 'defaultValue', type: 'string', description: 'Giá trị ban đầu.' },
    { name: 'RadioGroupItem.value', type: 'string', description: 'Giá trị của từng lựa chọn.' },
  ],
  notes: ['Đặt `aria-label` (hoặc bọc trong `FieldSet` + `FieldLegend`) để mô tả nhóm.'],
}
