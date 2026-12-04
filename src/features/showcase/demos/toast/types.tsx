import { toast } from 'sonner'

import { Button } from '@/components/ui/button'

function saveSettings() {
  return new Promise<{ name: string }>((resolve) =>
    setTimeout(() => resolve({ name: 'Cài đặt' }), 1500),
  )
}

export default function ToastTypesDemo() {
  return (
    <>
      <Button variant="outline" onClick={() => toast.success('Đã lưu thay đổi')}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error('Không thể xoá bản ghi')}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.info('Có phiên bản mới')}>
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast('Đã xoá 3 người dùng', {
            description: 'Bạn có thể hoàn tác trong 5 giây.',
            action: { label: 'Hoàn tác', onClick: () => toast.success('Đã khôi phục') },
          })
        }
      >
        Có action
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          void toast.promise(saveSettings(), {
            loading: 'Đang lưu...',
            success: (data) => `${data.name} đã được lưu`,
            error: 'Lưu thất bại',
          })
        }
      >
        Promise
      </Button>
    </>
  )
}
