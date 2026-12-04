import { DownloadIcon, PlusIcon } from 'lucide-react'

import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'

export default function PageHeaderBasicDemo() {
  return (
    <div className="w-full">
      <PageHeader
        title="Đơn hàng"
        description="Theo dõi và xử lý đơn hàng của khách."
        actions={
          <>
            <Button variant="outline">
              <DownloadIcon data-icon="inline-start" />
              Xuất Excel
            </Button>
            <Button>
              <PlusIcon data-icon="inline-start" />
              Tạo đơn
            </Button>
          </>
        }
      />
    </div>
  )
}
