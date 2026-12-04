import type { FieldError as RHFFieldError } from 'react-hook-form'

import { FieldError } from '@/components/ui/field'

/** Renders a react-hook-form field error with the shadcn/ui FieldError style. */
export function FormFieldError({ error }: { error?: RHFFieldError }) {
  if (!error?.message) return null
  return <FieldError errors={[{ message: error.message }]} />
}
