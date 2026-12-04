import { useState } from 'react'

import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const OPTIONS = [
  { value: 'daily', label: 'Hằng ngày' },
  { value: 'weekly', label: 'Hằng tuần' },
  { value: 'never', label: 'Không bao giờ' },
]

export default function RadioGroupBasicDemo() {
  const [value, setValue] = useState('weekly')

  return (
    <RadioGroup value={value} onValueChange={setValue} aria-label="Tần suất gửi email">
      {OPTIONS.map((option) => (
        <div key={option.value} className="flex items-center gap-2">
          <RadioGroupItem id={`demo-freq-${option.value}`} value={option.value} />
          <Label htmlFor={`demo-freq-${option.value}`}>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}
