import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Biểu tượng xoay cho thao tác đang xử lý ngắn (submit form, tải lại). Đã có `role="status"` và `aria-label`.',
  ],
  importCode: `import { Spinner } from '@/components/ui/spinner'`,
  install: 'pnpm dlx shadcn@latest add spinner',
  demos: [
    {
      file: 'spinner/basic',
      title: 'Kích thước và trong nút',
      description: 'Đổi kích thước bằng `size-*`, màu bằng `text-*`.',
    },
  ],
  notes: [
    'Tải cả trang dùng `FullPageSpinner` (`src/components/common/full-page-spinner.tsx`); tải danh sách thì ưu tiên `Skeleton`.',
  ],
}
