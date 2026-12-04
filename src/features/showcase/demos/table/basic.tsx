import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatNumber } from '@/lib/format'

const INVOICES = [
  { id: 'INV-001', customer: 'Công ty A', amount: 2_500_000 },
  { id: 'INV-002', customer: 'Công ty B', amount: 1_200_000 },
  { id: 'INV-003', customer: 'Công ty C', amount: 860_000 },
]

export default function TableBasicDemo() {
  const total = INVOICES.reduce((sum, invoice) => sum + invoice.amount, 0)

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-lg border">
      <Table>
        <TableCaption className="pb-3">Hoá đơn tháng này</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Mã</TableHead>
            <TableHead>Khách hàng</TableHead>
            <TableHead className="text-right">Số tiền (₫)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INVOICES.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.id}</TableCell>
              <TableCell>{invoice.customer}</TableCell>
              <TableCell className="text-right tabular-nums">
                {formatNumber(invoice.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Tổng</TableCell>
            <TableCell className="text-right tabular-nums">{formatNumber(total)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
