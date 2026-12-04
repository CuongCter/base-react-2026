import { WrenchIcon } from 'lucide-react'

import { StatusPage } from '@/components/common/status-page'
import { Button } from '@/components/ui/button'

export default function StatusPageBasicDemo() {
  return (
    <div className="w-full [&_[data-slot=empty]]:min-h-0">
      <StatusPage
        icon={WrenchIcon}
        code="503"
        title="Đang bảo trì"
        description="Tính năng này tạm thời không khả dụng. Vui lòng quay lại sau."
      >
        <Button variant="outline" onClick={() => window.location.reload()}>
          Tải lại
        </Button>
      </StatusPage>
    </div>
  )
}
