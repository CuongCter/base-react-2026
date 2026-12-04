import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    '`Field` là bộ component bố cục cho form của shadcn/ui: nhãn, mô tả, lỗi và nhóm trường. Field không tự quản lý state; trong dự án, state form do **React Hook Form** quản lý và validate bằng **Zod**.',
    'Mẫu chuẩn: mỗi trường bọc trong `Controller`, truyền `fieldState.invalid` vào `data-invalid` (Field) và `aria-invalid` (input), lỗi hiển thị bằng `FormFieldError`.',
  ],
  importCode: `import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { FormFieldError } from '@/components/common/form-field-error'
import { zMessage } from '@/i18n'`,
  install: 'pnpm dlx shadcn@latest add field',
  demos: [
    {
      file: 'field/basic',
      title: 'Bố cục cơ bản',
      description:
        '`FieldSet` + `FieldLegend` nhóm các trường liên quan; `orientation="horizontal"` cho switch/checkbox.',
    },
    {
      file: 'field/react-hook-form',
      title: 'Form hoàn chỉnh với React Hook Form + Zod',
      description:
        'Bấm "Lưu" khi để trống để xem lỗi. Đổi ngôn ngữ rồi submit lại: thông báo lỗi đổi theo nhờ `zMessage()`.',
    },
  ],
  props: [
    {
      name: 'Field.orientation',
      type: '"vertical" | "horizontal" | "responsive"',
      default: '"vertical"',
      description: 'Hướng bố cục nhãn và control.',
    },
    { name: 'Field.data-invalid', type: 'boolean', description: 'Tô đỏ nhãn khi trường có lỗi.' },
    {
      name: 'FieldError.errors',
      type: 'Array<{ message?: string }>',
      description: 'Danh sách lỗi; hoặc truyền nội dung qua `children`.',
    },
    {
      name: 'FormFieldError.error',
      type: 'FieldError (react-hook-form)',
      description: 'Truyền thẳng `fieldState.error`, tự ẩn khi không có lỗi.',
    },
    {
      name: 'zMessage(key, options?)',
      type: '(key, options) => () => string',
      description:
        'Tạo message cho Zod, được dịch theo ngôn ngữ hiện tại lúc validate. Key thuộc namespace `common`.',
    },
  ],
  notes: [
    'Luôn đặt `noValidate` trên `<form>` để dùng validate của Zod thay vì popup mặc định của trình duyệt.',
    'Mỗi input cần `id` trùng với `htmlFor` của `FieldLabel` để click vào nhãn và trình đọc màn hình hoạt động đúng.',
    'Lỗi từ server (vd. 409 trùng email) gán lại vào trường bằng `form.setError("email", { message })`.',
    'Với `Select`, truyền `value`/`onValueChange` thay vì spread `{...field}`.',
    'Schema đặt trong `features/<feature>/schemas.ts` để dùng chung giữa form, API và test.',
  ],
}
