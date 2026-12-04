import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

interface StatusPageProps {
  icon: LucideIcon
  code?: string
  title: string
  description?: string
  children?: ReactNode
}

export function StatusPage({ icon: Icon, code, title, description, children }: StatusPageProps) {
  return (
    <Empty className="min-h-[60vh]">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        {code && <p className="text-sm font-medium text-muted-foreground">{code}</p>}
        {/* Status pages replace the page content: expose the title as the page heading */}
        <EmptyTitle role="heading" aria-level={1}>
          {title}
        </EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {children && <EmptyContent className="flex-row justify-center">{children}</EmptyContent>}
    </Empty>
  )
}
