import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { FormFieldError } from '@/components/common/form-field-error'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { ApiError } from '@/lib/api'
import { getErrorMessage } from '@/lib/query-client'

import { useLogin } from '../hooks/use-login'
import { loginSchema, type LoginInput } from '../schemas'

interface LoginFormProps {
  defaultValues?: Partial<LoginInput>
  onSuccess: () => void | Promise<void>
}

export function LoginForm({ defaultValues, onSuccess }: LoginFormProps) {
  const { t } = useTranslation('auth')
  const login = useLogin()

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', ...defaultValues },
  })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await login.mutateAsync(values)
      await onSuccess()
    } catch (error) {
      const message =
        error instanceof ApiError && error.isUnauthorized
          ? t('login.invalidCredentials')
          : getErrorMessage(error)
      form.setError('root', { message })
    }
  })

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="login-email">{t('login.email')}</FieldLabel>
              <Input
                {...field}
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={fieldState.invalid}
              />
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="login-password">{t('login.password')}</FieldLabel>
              <Input
                {...field}
                id="login-password"
                type="password"
                autoComplete="current-password"
                aria-invalid={fieldState.invalid}
              />
              <FormFieldError error={fieldState.error} />
            </Field>
          )}
        />
        {form.formState.errors.root?.message && (
          <FieldError>{form.formState.errors.root.message}</FieldError>
        )}
        <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting && <Spinner />}
          {t('login.submit')}
        </Button>
      </FieldGroup>
    </form>
  )
}
