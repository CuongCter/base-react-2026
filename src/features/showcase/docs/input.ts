import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Ô nhập một dòng, nhận mọi thuộc tính của thẻ `input`. Trong form dùng kèm `Field` (xem trang Field & Form).',
  ],
  importCode: `import { Input } from '@/components/ui/input'`,
  install: 'pnpm dlx shadcn@latest add input',
  demos: [
    {
      file: 'input/basic',
      title: 'Cơ bản',
      description: 'Trạng thái lỗi được kích hoạt bằng `aria-invalid`.',
    },
    {
      file: 'input/with-icon',
      title: 'Có icon',
      description: 'Bọc `relative`, icon `absolute` và thêm `pl-8` cho input.',
    },
  ],
  props: [
    {
      name: 'type',
      type: 'string',
      default: '"text"',
      description: '`email`, `password`, `number`, `date`, `search`...',
    },
    {
      name: 'aria-invalid',
      type: 'boolean',
      description: 'Hiển thị viền đỏ khi giá trị không hợp lệ.',
    },
    {
      name: '...props',
      type: 'ComponentProps<"input">',
      description: 'Mọi thuộc tính của thẻ `input`.',
    },
  ],
  notes: [
    'Đặt `autoComplete` phù hợp (`email`, `current-password`, `new-password`...) để trình duyệt gợi ý đúng.',
    'Ô tìm kiếm thì debounce trước khi gọi API: xem `useDebouncedCallback` trong `src/hooks`.',
  ],
}
