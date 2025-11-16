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
    <div className="relative w-full overflow-auto rounded-md border">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="whitespace-nowrap">Pair</TableHead>
                    <TableHead className="whitespace-nowrap">Type</TableHead>
                    <TableHead className="whitespace-nowrap">Amount</TableHead>
                    <TableHead className="whitespace-nowrap">Price</TableHead>
                    <TableHead className="whitespace-nowrap">Timestamp</TableHead>
                    <TableHead className="text-right whitespace-nowrap">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {tradeHistory.map(trade => (
                    <TableRow key={trade.id}>
                        <TableCell className="font-medium whitespace-nowrap">{trade.pair}</TableCell>
                        <TableCell>
                            <div className={`flex items-center gap-2 ${trade.type === 'Buy' ? 'text-accent' : 'text-destructive'}`}>
                                {trade.type === 'Buy' ? <ArrowUp className="h-4 w-4"/> : <ArrowDown className="h-4 w-4"/>}
                                {trade.type}
                            </div>
                        </TableCell>
                        <TableCell className="whitespace-nowrap">{trade.amount.toLocaleString()}</TableCell>
                        <TableCell className="whitespace-nowrap">{formatCurrency(trade.price)}</TableCell>
                        <TableCell className="whitespace-nowrap">{new Date(trade.timestamp).toLocaleString()}</TableCell>
                        <TableCell className="text-right whitespace-nowrap">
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
