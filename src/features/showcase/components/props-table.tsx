import { useTranslation } from 'react-i18next'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import type { PropDoc } from '../types'
import { InlineMarkdown } from './inline-markdown'

export function PropsTable({ props }: { props: PropDoc[] }) {
  const { t } = useTranslation('showcase')
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead>{t('props.name')}</TableHead>
            <TableHead>{t('props.type')}</TableHead>
            <TableHead>{t('props.default')}</TableHead>
            <TableHead className="w-1/2">{t('props.description')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {props.map((prop) => (
            <TableRow key={prop.name}>
              <TableCell className="font-mono text-xs font-medium">{prop.name}</TableCell>
              <TableCell className="max-w-64 font-mono text-xs whitespace-normal text-muted-foreground">
                {prop.type}
              </TableCell>
              <TableCell className="font-mono text-xs">{prop.default ?? '—'}</TableCell>
              <TableCell className="text-sm whitespace-normal">
                <InlineMarkdown text={prop.description} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
