import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: [
    'Chú thích ngắn khi hover hoặc focus. `TooltipProvider` đã được bọc sẵn ở `src/app/app.tsx`.',
  ],
  importCode: `import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'`,
  install: 'pnpm dlx shadcn@latest add tooltip',
  demos: [{ file: 'tooltip/basic', title: 'Cơ bản' }],
  props: [
    {
      name: 'TooltipContent.side',
      type: '"top" | "right" | "bottom" | "left"',
      default: '"top"',
      description: 'Vị trí hiển thị.',
    },
    {
      name: 'TooltipTrigger.asChild',
      type: 'boolean',
      description: 'Dùng phần tử con (thường là Button) làm trigger.',
    },
  ],
  notes: [
    'Tooltip **không** hiển thị trên thiết bị cảm ứng: đừng đặt thông tin bắt buộc trong tooltip.',
    'Trigger phải focus được (button, link) để người dùng bàn phím xem được.',
  ],
}
