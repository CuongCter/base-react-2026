import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Danh sách chọn một giá trị, dựa trên Radix Select (hỗ trợ bàn phím, trình đọc màn hình).',
  ],
  importCode: `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'`,
  install: 'pnpm dlx shadcn@latest add select',
  demos: [
    {
      file: 'select/basic',
      title: 'Controlled',
      description: 'Giá trị là `string`; `placeholder` hiện khi `value` rỗng.',
    },
  ],
  props: [
    {
      name: 'Select.value / onValueChange',
      type: 'string / (value: string) => void',
      description: 'Điều khiển giá trị (controlled).',
    },
    { name: 'Select.defaultValue', type: 'string', description: 'Giá trị ban đầu (uncontrolled).' },
    {
      name: 'SelectTrigger.size',
      type: '"sm" | "default"',
      default: '"default"',
      description: 'Chiều cao của ô chọn.',
    },
    {
      name: 'SelectItem.value',
      type: 'string',
      description: 'Giá trị của mục, **không được là chuỗi rỗng**.',
    },
  ],
  notes: [
    'Muốn có lựa chọn "Tất cả" thì dùng giá trị đặc biệt như `"all"` rồi map về `undefined` (xem `UsersToolbar`).',
    'Đặt `id` cho `SelectTrigger` để `Label htmlFor` trỏ tới.',
    'Danh sách dài hoặc cần tìm kiếm: cân nhắc thêm component Combobox (`pnpm dlx shadcn@latest add combobox`).',
  ],
}
