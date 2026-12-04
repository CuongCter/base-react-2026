import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Thông báo ngắn ở góc màn hình, dùng thư viện **sonner**. `<Toaster />` đã được gắn sẵn trong `src/app/app.tsx`, chỉ cần gọi hàm `toast` ở bất kỳ đâu (kể cả ngoài component).',
    'Lỗi của mutation (TanStack Query) **tự động** hiện toast nhờ `MutationCache` trong `src/lib/query-client.ts`; tắt bằng `meta: { skipErrorToast: true }` khi muốn tự hiển thị lỗi trong form.',
  ],
  importCode: `import { toast } from 'sonner'`,
  demos: [
    {
      file: 'toast/types',
      title: 'Các loại toast',
      description: '`toast.promise` tự chuyển trạng thái loading → success/error.',
    },
  ],
  props: [
    {
      name: 'toast(message, options?)',
      type: '(string | ReactNode, ExternalToast) => id',
      description: 'Toast thường. Có `toast.success`, `.error`, `.info`, `.warning`, `.loading`.',
    },
    { name: 'options.description', type: 'ReactNode', description: 'Dòng mô tả phụ.' },
    {
      name: 'options.action',
      type: '{ label, onClick }',
      description: 'Nút hành động (vd. Hoàn tác).',
    },
    {
      name: 'options.duration',
      type: 'number (ms)',
      default: '4000',
      description: 'Thời gian hiển thị.',
    },
    {
      name: 'toast.promise(promise, msgs)',
      type: '{ loading, success, error }',
      description: 'Toast theo trạng thái của promise.',
    },
  ],
  notes: [
    'Toast dành cho phản hồi **sau hành động** (đã lưu, đã xoá). Lỗi validation hiển thị ngay tại trường, không dùng toast.',
    'Thông điệp ngắn gọn, viết qua `t()` để được dịch.',
  ],
}
