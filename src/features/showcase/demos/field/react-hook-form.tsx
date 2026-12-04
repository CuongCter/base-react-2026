import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

import { FormFieldError } from '@/components/common/form-field-error'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { zMessage } from '@/i18n'

// Messages use zMessage() so they follow the current UI language
const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: zMessage('validation.minLength', { count: 2 }) }),
  email: z.email({ error: zMessage('validation.email') }),
  role: z.enum(['admin', 'editor', 'viewer'], { error: zMessage('validation.required') }),
})

type FormValues = z.infer<typeof schema>

export default function FieldReactHookFormDemo() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '' },
  })

  const onSubmit = form.handleSubmit(async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 800)) // call your mutation here
    toast.success(`Đã lưu: ${values.name} (${values.role})`)
    form.reset()
  })

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-sm">
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-name">Họ tên</FieldLabel>
              <Input {...field} id="rhf-name" aria-invalid={fieldState.invalid} />
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-email">Email</FieldLabel>
              <Input {...field} id="rhf-email" type="email" aria-invalid={fieldState.invalid} />
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-role">Vai trò</FieldLabel>
              <Select name={field.name} value={field.value ?? ''} onValueChange={field.onChange}>
                <SelectTrigger
                  id="rhf-role"
                  aria-invalid={fieldState.invalid}
                  onBlur={field.onBlur}
                >
                  <SelectValue placeholder="Chọn vai trò" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Quản trị viên</SelectItem>
                  <SelectItem value="editor">Biên tập viên</SelectItem>
                  <SelectItem value="viewer">Người xem</SelectItem>
                </SelectContent>
              </Select>
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting && <Spinner />}
          Lưu
        </Button>
      </FieldGroup>
    </form>
  )
}
