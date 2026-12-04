import { MoreHorizontalIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function CardBasicDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Gói Pro</CardTitle>
        <CardDescription>Gia hạn vào 01/01/2027</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="Tuỳ chọn">
            <MoreHorizontalIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold tabular-nums">499.000 ₫</p>
        <p className="text-sm text-muted-foreground">mỗi tháng, tối đa 20 người dùng</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1">Nâng cấp</Button>
        <Button variant="outline" className="flex-1">
          Chi tiết
        </Button>
      </CardFooter>
    </Card>
  )
}
