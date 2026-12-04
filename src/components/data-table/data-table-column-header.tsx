import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface DataTableColumnHeaderProps {
  title: string
  /** Current direction; passed as a value so the header re-renders when it changes */
  sorted: false | 'asc' | 'desc'
  canSort: boolean
  onToggle?: (event: unknown) => void
}

export function DataTableColumnHeader({
  title,
  sorted,
  canSort,
  onToggle,
}: DataTableColumnHeaderProps) {
  if (!canSort) return <span>{title}</span>

  const Icon = sorted === 'asc' ? ArrowUpIcon : sorted === 'desc' ? ArrowDownIcon : ArrowUpDownIcon
  const ariaSort = sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'

  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-2.5 data-[sorted=false]:text-muted-foreground"
      data-sorted={sorted !== false}
      aria-sort={ariaSort}
      onClick={onToggle}
    >
      {title}
      <Icon className="size-3.5" />
    </Button>
  )
}
