import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { portfolioAssets } from "@/lib/data"
import { formatCurrency, formatPercentage } from "@/lib/utils"
import { Bitcoin, Pocket, Apple, Gem, CircleDollarSign, TrendingUp, TrendingDown } from "lucide-react"

const iconMap = {
    Bitcoin: <Bitcoin className="h-6 w-6" />,
    Pocket: <Pocket className="h-6 w-6" />,
    Apple: <Apple className="h-6 w-6" />,
    Gem: <Gem className="h-6 w-6" />,
    CircleDollarSign: <CircleDollarSign className="h-6 w-6" />
}

export function PortfolioAssetsTable() {
  const totalValue = portfolioAssets.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <div className="rounded-md border">
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[250px]">Asset</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>24h Change</TableHead>
                <TableHead className="text-right">Allocation</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {portfolioAssets.map(asset => (
                    <TableRow key={asset.id}>
                        <TableCell>
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-muted/50 rounded-md">
                                    {iconMap[asset.icon as keyof typeof iconMap] || <CircleDollarSign className="h-6 w-6" />}
                                </div>
                                <div>
                                    <div className="font-medium">{asset.name}</div>
                                    <div className="text-sm text-muted-foreground">{asset.ticker}</div>
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>{formatCurrency(asset.value)}</TableCell>
                        <TableCell>
                            <div className={`flex items-center gap-2 font-medium ${asset.change >= 0 ? 'text-accent' : 'text-destructive'}`}>
                                {asset.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                                {asset.change}%
                            </div>
                        </TableCell>
                        <TableCell className="text-right">
                           <div className="flex flex-col items-end gap-1">
                             <span className="font-medium">{formatPercentage(asset.allocation)}</span>
                             <Progress value={asset.allocation} className="h-1 w-20"/>
                           </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </div>
  )
}
