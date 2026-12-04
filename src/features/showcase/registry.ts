import type { ShowcaseEntry } from './types'

/**
 * Every documented component. To add one:
 * 1. add an entry here,
 * 2. create `docs/<slug>.ts` exporting `doc`,
 * 3. create the demo files referenced by the doc in `demos/<slug>/`.
 * The showcase test checks that all three stay in sync.
 */
export const SHOWCASE_ENTRIES: ShowcaseEntry[] = [
  // Actions
  {
    slug: 'button',
    name: 'Button',
    category: 'actions',
    source: 'ui',
    summary: 'Nút bấm với nhiều biến thể, kích thước, icon và trạng thái loading.',
  },

  // Forms
  {
    slug: 'field',
    name: 'Field & Form',
    category: 'forms',
    source: 'ui',
    summary: 'Bố cục trường nhập liệu và cách dựng form với React Hook Form + Zod.',
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'forms',
    source: 'ui',
    summary: 'Ô nhập văn bản một dòng.',
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'forms',
    source: 'ui',
    summary: 'Ô nhập văn bản nhiều dòng.',
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'forms',
    source: 'ui',
    summary: 'Chọn một giá trị trong danh sách.',
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'forms',
    source: 'ui',
    summary: 'Bật/tắt một lựa chọn hoặc chọn nhiều mục.',
  },
  {
    slug: 'radio-group',
    name: 'Radio Group',
    category: 'forms',
    source: 'ui',
    summary: 'Chọn đúng một mục trong nhóm.',
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'forms',
    source: 'ui',
    summary: 'Công tắc bật/tắt có hiệu lực ngay.',
  },

  // Data display
  {
    slug: 'data-table',
    name: 'DataTable',
    category: 'dataDisplay',
    source: 'app',
    summary: 'Bảng dữ liệu phân trang/sắp xếp phía server, dùng TanStack Table v9.',
  },
  {
    slug: 'table',
    name: 'Table',
    category: 'dataDisplay',
    source: 'ui',
    summary: 'Bảng HTML đã style sẵn cho dữ liệu tĩnh.',
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'dataDisplay',
    source: 'ui',
    summary: 'Khung nhóm nội dung có header, nội dung và footer.',
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'dataDisplay',
    source: 'ui',
    summary: 'Nhãn nhỏ thể hiện trạng thái hoặc phân loại.',
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'dataDisplay',
    source: 'ui',
    summary: 'Ảnh đại diện với chữ viết tắt dự phòng.',
  },

  // Feedback
  {
    slug: 'toast',
    name: 'Toast (sonner)',
    category: 'feedback',
    source: 'ui',
    summary: 'Thông báo ngắn, tự ẩn sau vài giây.',
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: 'feedback',
    source: 'ui',
    summary: 'Thông báo nổi bật nằm cố định trong trang.',
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'feedback',
    source: 'ui',
    summary: 'Khung giữ chỗ khi đang tải dữ liệu.',
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'feedback',
    source: 'ui',
    summary: 'Biểu tượng đang xử lý.',
  },
  {
    slug: 'empty',
    name: 'Empty',
    category: 'feedback',
    source: 'ui',
    summary: 'Trạng thái trống: chưa có dữ liệu, không có kết quả.',
  },
  {
    slug: 'status-page',
    name: 'StatusPage',
    category: 'feedback',
    source: 'app',
    summary: 'Trang trạng thái toàn màn hình (404, 403, lỗi).',
  },

  // Overlay
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'overlay',
    source: 'ui',
    summary: 'Hộp thoại modal cho nội dung hoặc form ngắn.',
  },
  {
    slug: 'alert-dialog',
    name: 'Alert Dialog',
    category: 'overlay',
    source: 'ui',
    summary: 'Hộp thoại xác nhận hành động quan trọng.',
  },
  {
    slug: 'sheet',
    name: 'Sheet',
    category: 'overlay',
    source: 'ui',
    summary: 'Panel trượt từ cạnh màn hình, hợp cho form tạo/sửa.',
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'overlay',
    source: 'ui',
    summary: 'Menu thao tác mở từ một nút.',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'overlay',
    source: 'ui',
    summary: 'Chú thích ngắn khi hover/focus.',
  },

  // Navigation
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'navigation',
    source: 'ui',
    summary: 'Chuyển giữa các nhóm nội dung cùng cấp.',
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'navigation',
    source: 'ui',
    summary: 'Đường dẫn phân cấp của trang hiện tại.',
  },

  // Layout
  {
    slug: 'page-header',
    name: 'PageHeader',
    category: 'layout',
    source: 'app',
    summary: 'Tiêu đề trang kèm mô tả và nút thao tác.',
  },
  {
    slug: 'separator',
    name: 'Separator',
    category: 'layout',
    source: 'ui',
    summary: 'Đường phân cách ngang hoặc dọc.',
  },

  // Access control
  {
    slug: 'can',
    name: 'Can (phân quyền)',
    category: 'access',
    source: 'app',
    summary: 'Ẩn/hiện UI theo permission của người dùng.',
  },
]

export function findShowcaseEntry(slug: string) {
  return SHOWCASE_ENTRIES.find((entry) => entry.slug === slug)
}
