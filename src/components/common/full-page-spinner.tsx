import { Spinner } from '@/components/ui/spinner'

export function FullPageSpinner({ label }: { label?: string }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 text-muted-foreground">
      <Spinner className="size-6" />
      {label && <p className="text-sm">{label}</p>}
    </div>
  )
}
