import { useState } from 'react'

import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

export default function SwitchBasicDemo() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Switch id="demo-notify" checked={enabled} onCheckedChange={setEnabled} />
        <Label htmlFor="demo-notify">Nhận thông báo ({enabled ? 'bật' : 'tắt'})</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="demo-small" size="sm" defaultChecked />
        <Label htmlFor="demo-small">Kích thước nhỏ</Label>
      </div>
    </div>
  )
}
