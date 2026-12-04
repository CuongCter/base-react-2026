import { AlertCircleIcon, InfoIcon } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

export default function AlertVariantsDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Alert>
        <InfoIcon />
        <AlertTitle>Bảo trì hệ thống</AlertTitle>
        <AlertDescription>Hệ thống sẽ bảo trì từ 22:00 đến 23:00 tối nay.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Không thể đồng bộ dữ liệu</AlertTitle>
        <AlertDescription>Kiểm tra kết nối mạng rồi thử lại.</AlertDescription>
      </Alert>
    </div>
  )
}
