import { Link } from '@tanstack/react-router'
import { ArrowRightIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

export default function ButtonAsLinkDemo() {
  return (
    <Button variant="outline" asChild>
      <Link to="/users">
        Tới trang Users
        <ArrowRightIcon data-icon="inline-end" />
      </Link>
    </Button>
  )
}
