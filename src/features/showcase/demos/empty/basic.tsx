import { FolderOpenIcon, PlusIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

export default function EmptyBasicDemo() {
  return (
    <Empty className="w-full border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle>Chưa có dự án nào</EmptyTitle>
        <EmptyDescription>Tạo dự án đầu tiên để bắt đầu quản lý công việc.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <PlusIcon data-icon="inline-start" />
          Tạo dự án
        </Button>
      </EmptyContent>
    </Empty>
  )
}
