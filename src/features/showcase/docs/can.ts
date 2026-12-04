import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Phân quyền phía giao diện theo permission dạng `<resource>.<action>` (khai báo tại `src/config/permissions.ts`). Quyền `*` là toàn quyền.',
    'Ẩn UI chỉ là trải nghiệm người dùng: **backend vẫn phải kiểm tra quyền**. Để chặn cả trang, dùng `requirePermission` trong `beforeLoad` của route.',
  ],
  importCode: `import { PERMISSIONS } from '@/config/permissions'
import { Can, requirePermission, usePermission, usePermissionChecker } from '@/features/auth'`,
  demos: [
    {
      file: 'can/basic',
      title: 'Các cách kiểm tra quyền',
      description: 'Kết quả phụ thuộc tài khoản đang đăng nhập.',
    },
  ],
  props: [
    { name: 'Can.permission', type: 'Permission | Permission[]', description: 'Quyền cần có.' },
    {
      name: 'Can.mode',
      type: '"all" | "any"',
      default: '"all"',
      description: '`all`: cần đủ mọi quyền; `any`: chỉ cần một.',
    },
    {
      name: 'Can.fallback',
      type: 'ReactNode',
      default: 'null',
      description: 'Nội dung hiển thị khi không có quyền.',
    },
    {
      name: 'usePermission(required, mode?)',
      type: 'boolean',
      description: 'Dạng hook, dùng để `disabled` hoặc rẽ nhánh logic.',
    },
    {
      name: 'usePermissionChecker()',
      type: '(required, mode?) => boolean',
      description: 'Trả về hàm kiểm tra, tiện khi lọc danh sách (vd. menu).',
    },
    {
      name: 'requirePermission(user, required, mode?)',
      type: 'void (throws redirect)',
      description: 'Dùng trong `beforeLoad`; không đủ quyền thì chuyển tới `/forbidden`.',
    },
  ],
  notes: [
    'Luôn dùng hằng `PERMISSIONS.x.y` thay vì gõ chuỗi để TypeScript bắt lỗi chính tả.',
    'Chặn route: `beforeLoad: ({ context }) => requirePermission(context.user, PERMISSIONS.users.read)`.',
    'Ẩn mục menu: khai báo `permission` trong `src/config/navigation.ts`.',
  ],
}
