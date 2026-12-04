import { Separator } from '@/components/ui/separator'

export default function SeparatorBasicDemo() {
  return (
    <div className="w-full max-w-sm">
      <p className="font-medium">Base Admin</p>
      <p className="text-sm text-muted-foreground">Khung dự án cho trang quản trị.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Tài liệu</span>
        <Separator orientation="vertical" />
        <span>Changelog</span>
        <Separator orientation="vertical" />
        <span>Hỗ trợ</span>
      </div>
    </div>
  )
}
