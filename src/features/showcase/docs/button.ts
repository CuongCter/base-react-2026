import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Dùng `Button` cho mọi hành động: submit form, mở dialog, chuyển trang. Mỗi màn hình nên chỉ có **một** nút chính (variant `default`); các hành động phụ dùng `outline`, `secondary` hoặc `ghost`.',
  ],
  importCode: `import { Button } from '@/components/ui/button'`,
  install: 'pnpm dlx shadcn@latest add button',
  demos: [
    {
      file: 'button/variants',
      title: 'Biến thể',
      description: 'Chọn variant theo mức độ quan trọng của hành động.',
    },
    {
      file: 'button/sizes',
      title: 'Kích thước',
      description: 'Nút chỉ có icon (`size="icon"`) bắt buộc có `aria-label`.',
    },
    {
      file: 'button/icon-loading',
      title: 'Icon và trạng thái loading',
      description:
        'Gắn `data-icon="inline-start"` / `"inline-end"` cho icon để padding cân đối. Khi đang xử lý: `disabled` + `<Spinner />`.',
    },
    {
      file: 'button/as-link',
      title: 'Dùng như một link',
      description:
        '`asChild` truyền style của Button xuống phần tử con (ở đây là `Link` của router).',
    },
  ],
  props: [
    {
      name: 'variant',
      type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
      default: '"default"',
      description: 'Kiểu hiển thị.',
    },
    {
      name: 'size',
      type: '"xs" | "sm" | "default" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
      default: '"default"',
      description: 'Kích thước. Các size `icon-*` dành cho nút vuông chỉ có icon.',
    },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description:
        'Render phần tử con (vd. `Link`, `a`) với style của Button thay vì thẻ `button`.',
    },
    {
      name: '...props',
      type: 'ComponentProps<"button">',
      description: 'Mọi thuộc tính của thẻ `button`: `type`, `disabled`, `onClick`...',
    },
  ],
  notes: [
    'Trong form, nút không submit phải có `type="button"` (mặc định của HTML là `submit`).',
    'Điều hướng thì dùng `asChild` + `Link` thay vì `onClick={() => navigate(...)}`: giữ được mở tab mới, preload khi hover.',
    'Hành động nguy hiểm (xoá) dùng `variant="destructive"` và luôn đi kèm xác nhận bằng `AlertDialog`.',
  ],
}
