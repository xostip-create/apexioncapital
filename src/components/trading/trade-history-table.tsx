import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { tradeHistory } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import { ArrowDown, ArrowUp } from "lucide-react"

export function TradeHistoryTable() {
  return (
    <div className="rounded-md border">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Pair</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {tradeHistory.map(trade => (
                    <TableRow key={trade.id}>
                        <TableCell className="font-medium">{trade.pair}</TableCell>
                        <TableCell>
                            <div className={`flex items-center gap-2 ${trade.type === 'Buy' ? 'text-accent' : 'text-destructive'}`}>
                                {trade.type === 'Buy' ? <ArrowUp className="h-4 w-4"/> : <ArrowDown className="h-4 w-4"/>}
                                {trade.type}
                            </div>
                        </TableCell>
                        <TableCell>{trade.amount.toLocaleString()}</TableCell>
                        <TableCell>{formatCurrency(trade.price)}</TableCell>
                        <TableCell>{new Date(trade.timestamp).toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                           <Badge variant={trade.status === "Filled" ? "default" : "outline"}
                             className={trade.status === "Filled" ? "bg-accent/20 text-accent-foreground border-accent/20" : ""}
                           >
                            {trade.status}
                           </Badge>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </div>
  )
}
