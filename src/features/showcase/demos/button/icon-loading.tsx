import { DownloadIcon, SendIcon } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'

export default function ButtonIconLoadingDemo() {
  const [loading, setLoading] = useState(false)

  const submit = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <>
      <Button variant="outline">
        <DownloadIcon data-icon="inline-start" />
        Tải xuống
      </Button>
      <Button onClick={submit} disabled={loading}>
        {loading ? <Spinner /> : <SendIcon data-icon="inline-start" />}
        {loading ? 'Đang gửi...' : 'Gửi'}
      </Button>
    </>
  )
}
