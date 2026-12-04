import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function InputBasicDemo() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-2">
        <Label htmlFor="demo-email">Email</Label>
        <Input id="demo-email" type="email" placeholder="you@example.com" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="demo-disabled">Không cho sửa</Label>
        <Input id="demo-disabled" defaultValue="Chỉ đọc" disabled />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="demo-invalid">Có lỗi</Label>
        <Input id="demo-invalid" defaultValue="abc" aria-invalid />
      </div>
    </div>
  )
}
