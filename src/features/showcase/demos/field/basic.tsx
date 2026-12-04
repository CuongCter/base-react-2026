import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'

export default function FieldBasicDemo() {
  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend>Thông tin tài khoản</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="demo-field-name">Họ tên</FieldLabel>
          <Input id="demo-field-name" placeholder="Nguyễn Văn A" />
          <FieldDescription>Tên hiển thị trong hệ thống.</FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="demo-field-email">Email</FieldLabel>
          <Input id="demo-field-email" defaultValue="abc@" aria-invalid />
          <FieldError>Email không hợp lệ</FieldError>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="demo-field-2fa">Xác thực 2 bước</FieldLabel>
            <FieldDescription>Yêu cầu mã OTP khi đăng nhập.</FieldDescription>
          </FieldContent>
          <Switch id="demo-field-2fa" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
