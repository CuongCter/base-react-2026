import { useState } from 'react'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function SelectBasicDemo() {
  const [role, setRole] = useState('')

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="demo-role">Vai trò</Label>
      <Select value={role} onValueChange={setRole}>
        <SelectTrigger id="demo-role" className="w-full">
          <SelectValue placeholder="Chọn vai trò" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Vai trò</SelectLabel>
            <SelectItem value="admin">Quản trị viên</SelectItem>
            <SelectItem value="editor">Biên tập viên</SelectItem>
            <SelectItem value="viewer">Người xem</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground">Giá trị: {role || '(chưa chọn)'}</p>
    </div>
  )
}
