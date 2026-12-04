import { InfoIcon, Trash2Icon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export default function TooltipBasicDemo() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Xoá">
            <Trash2Icon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Xoá bản ghi</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button" className="text-muted-foreground" aria-label="Giải thích">
            <InfoIcon className="size-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="right" className="max-w-56">
          Doanh thu được tính sau khi trừ chiết khấu và thuế.
        </TooltipContent>
      </Tooltip>
    </>
  )
}
