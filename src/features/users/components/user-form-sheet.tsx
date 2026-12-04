import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Spinner } from '@/components/ui/spinner'
import { ROLES } from '@/config/roles'
import { ApiError } from '@/lib/api'

import { useCreateUser, useUpdateUser } from '../api/queries'
import { userFormSchema, type UserFormValues } from '../schemas'
import { USER_STATUSES, type User } from '../types'

const EMPTY_VALUES: UserFormValues = { name: '', email: '', role: 'viewer', status: 'active' }

interface UserFormSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Edit mode when provided, create mode otherwise */
  user?: User | null
}

export function UserFormSheet({ open, onOpenChange, user }: UserFormSheetProps) {
  const { t } = useTranslation(['users', 'common'])
  const isEdit = Boolean(user)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{isEdit ? t('editTitle') : t('createTitle')}</SheetTitle>
          <SheetDescription>
            {isEdit ? t('editDescription') : t('createDescription')}
          </SheetDescription>
        </SheetHeader>
        {/* Remount the form for each user so default values are fresh */}
        <UserForm key={user?.id ?? 'new'} user={user} onDone={() => onOpenChange(false)} />
      </SheetContent>
    </Sheet>
  )
}

function UserForm({ user, onDone }: { user?: User | null; onDone: () => void }) {
  const { t } = useTranslation(['users', 'common'])
  const createUser = useCreateUser()
  const updateUser = useUpdateUser()

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: user
      ? { name: user.name, email: user.email, role: user.role, status: user.status }
      : EMPTY_VALUES,
  })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      if (user) {
        await updateUser.mutateAsync({ id: user.id, input: values })
        toast.success(t('updated'))
      } else {
        await createUser.mutateAsync(values)
        toast.success(t('created'))
      }
      onDone()
    } catch (error) {
      // Map server-side validation errors back to the fields
      if (error instanceof ApiError && error.status === 409) {
        form.setError('email', { message: t('emailTaken') })
      }
    }
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-1 flex-col overflow-y-auto">
      <FieldGroup className="flex-1 px-4">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="user-name">{t('fields.name')}</FieldLabel>
              <Input {...field} id="user-name" aria-invalid={fieldState.invalid} />
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="user-email">{t('fields.email')}</FieldLabel>
              <Input {...field} id="user-email" type="email" aria-invalid={fieldState.invalid} />
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="user-role">{t('fields.role')}</FieldLabel>
              <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="user-role"
                  aria-invalid={fieldState.invalid}
                  onBlur={field.onBlur}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((role) => (
                    <SelectItem key={role} value={role}>
                      {t(`roles.${role}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        <Controller
          name="status"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="user-status">{t('fields.status')}</FieldLabel>
              <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="user-status"
                  aria-invalid={fieldState.invalid}
                  onBlur={field.onBlur}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {USER_STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {t(`statuses.${status}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
      </FieldGroup>
      <SheetFooter>
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting && <Spinner />}
          {t('common:actions.save')}
        </Button>
        <Button type="button" variant="outline" onClick={onDone}>
          {t('common:actions.cancel')}
        </Button>
      </SheetFooter>
    </form>
  )
}
