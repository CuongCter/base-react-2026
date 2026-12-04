import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'

export default function SpinnerBasicDemo() {
  return (
    <>
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8 text-muted-foreground" />
      <Button disabled>
        <Spinner />
        Đang xử lý
      </Button>
    </>
  )
}
