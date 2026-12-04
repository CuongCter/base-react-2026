import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Trang trạng thái dựng trên `Empty`, dùng cho 404 (`NotFound`), 403 (route `/forbidden`) và lỗi route (`ErrorFallback`). Các trang này đã được nối sẵn vào router.',
  ],
  importCode: `import { StatusPage } from '@/components/common/status-page'`,
  demos: [
    {
      file: 'status-page/basic',
      title: 'Trang tuỳ biến',
      description: 'Mặc định chiếm `min-h-[60vh]`; demo thu nhỏ lại để vừa khung.',
    },
  ],
  props: [
    { name: 'icon', type: 'LucideIcon', description: 'Icon minh hoạ.' },
    {
      name: 'code',
      type: 'string',
      description: 'Mã trạng thái hiển thị phía trên tiêu đề (vd. `"404"`).',
    },
    { name: 'title', type: 'string', description: 'Tiêu đề.' },
    { name: 'description', type: 'string', description: 'Mô tả.' },
    { name: 'children', type: 'ReactNode', description: 'Các nút hành động.' },
  ],
  notes: [
    'Không cần tự render 404: route không tồn tại hoặc `throw notFound()` trong loader sẽ dùng `NotFound`.',
    'Lỗi ném ra trong loader/component được `ErrorFallback` bắt và có nút "Thử lại".',
  ],
}
