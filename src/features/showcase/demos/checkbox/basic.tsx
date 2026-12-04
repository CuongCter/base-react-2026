import { useState } from 'react'

import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

const PERMISSIONS = ['users.read', 'users.create', 'users.update', 'users.delete']

export default function CheckboxBasicDemo() {
  const [selected, setSelected] = useState<string[]>(['users.read'])

  const toggle = (permission: string, checked: boolean) =>
    setSelected((prev) => (checked ? [...prev, permission] : prev.filter((p) => p !== permission)))

  return (
    <div className="flex flex-col gap-3">
      {PERMISSIONS.map((permission) => (
        <div key={permission} className="flex items-center gap-2">
          <Checkbox
            id={`demo-${permission}`}
            checked={selected.includes(permission)}
            onCheckedChange={(checked) => toggle(permission, checked === true)}
          />
          <Label htmlFor={`demo-${permission}`} className="font-mono text-xs">
            {permission}
          </Label>
        </div>
      ))}
      <div className="flex items-center gap-2">
        <Checkbox id="demo-disabled-checkbox" disabled />
        <Label htmlFor="demo-disabled-checkbox">Không khả dụng</Label>
      </div>
    </div>
  )
}
