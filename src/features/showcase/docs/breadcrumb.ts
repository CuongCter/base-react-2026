import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Đường dẫn phân cấp. Breadcrumb trên header (`AppBreadcrumb`) đã **tự động** dựng từ các route đang khớp, bạn chỉ cần khai báo trong route.',
    'Trang tĩnh: `staticData: { breadcrumb: "nav.users" }` (key i18n, namespace `common`).',
    'Trang động: loader trả về `{ crumb: "Tên bản ghi" }` (xem route `components/$slug`).',
  ],
  importCode: `import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'`,
  install: 'pnpm dlx shadcn@latest add breadcrumb',
  demos: [
    {
      file: 'breadcrumb/basic',
      title: 'Dùng thủ công',
      description: '`BreadcrumbLink asChild` + `Link` để điều hướng phía client.',
    },
  ],
  notes: ['Mục cuối là trang hiện tại, dùng `BreadcrumbPage` (không phải link).'],
}
