import { CheckIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'

export default function BadgeVariantsDemo() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">
        <CheckIcon />
        Đã duyệt
      </Badge>
    </>
  )
}
