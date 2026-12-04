import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

export default function SheetBasicDemo() {
  return (
    <>
      {(['right', 'left', 'bottom'] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline">Mở từ {side}</Button>
          </SheetTrigger>
          <SheetContent side={side} className={side === 'bottom' ? '' : 'sm:max-w-md'}>
            <SheetHeader>
              <SheetTitle>Bộ lọc nâng cao</SheetTitle>
              <SheetDescription>Thu hẹp danh sách theo nhiều tiêu chí.</SheetDescription>
            </SheetHeader>
            <FieldGroup className="px-4">
              <Field>
                <FieldLabel htmlFor={`demo-sheet-from-${side}`}>Từ ngày</FieldLabel>
                <Input id={`demo-sheet-from-${side}`} type="date" />
              </Field>
            </FieldGroup>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Áp dụng</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </>
  )
}
