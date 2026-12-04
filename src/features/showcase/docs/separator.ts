import type { ComponentDoc } from '../types'

export const doc: ComponentDoc = {
  description: ['Đường kẻ phân tách nội dung theo chiều ngang hoặc dọc.'],
  importCode: `import { Separator } from '@/components/ui/separator'`,
  install: 'pnpm dlx shadcn@latest add separator',
  demos: [
    {
      file: 'separator/basic',
      title: 'Ngang và dọc',
      description:
        'Separator dọc cao bằng phần tử cha (`self-stretch`): đặt chiều cao cho cha, hoặc `data-vertical:h-4 data-vertical:self-center`.',
    },
  ],
  props: [
    {
      name: 'orientation',
      type: '"horizontal" | "vertical"',
      default: '"horizontal"',
      description: 'Hướng.',
    },
    {
      name: 'decorative',
      type: 'boolean',
      default: 'true',
      description:
        'Bỏ qua với trình đọc màn hình. Đặt `false` nếu đường kẻ mang ý nghĩa phân nhóm.',
    },
  ],
}
