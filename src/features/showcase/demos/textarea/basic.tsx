import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export default function TextareaBasicDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="demo-note">Ghi chú</Label>
      <Textarea id="demo-note" placeholder="Nhập ghi chú..." rows={4} />
    </div>
  )
}
