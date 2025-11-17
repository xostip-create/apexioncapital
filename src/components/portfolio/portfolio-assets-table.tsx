'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { formatCurrency, formatPercentage } from "@/lib/utils"
import { Bitcoin, Pocket, Apple, Gem, CircleDollarSign, TrendingUp, TrendingDown } from "lucide-react"
import { Skeleton } from "../ui/skeleton"
import type { Asset } from "@/app/portfolio/page";
import { useTranslation } from "@/context/translation-context";

const iconMap = {
    Bitcoin: <Bitcoin className="h-6 w-6" />,
    Pocket: <Pocket className="h-6 w-6" />,
    Apple: <Apple className="h-6 w-6" />,
    Gem: <Gem className="h-6 w-6" />,
    CircleDollarSign: <CircleDollarSign className="h-6 w-6" />
}

type PortfolioAssetsTableProps = {
  portfolioAssets: Asset[] | null;
  isLoading: boolean;
};


export function PortfolioAssetsTable({ portfolioAssets, isLoading }: PortfolioAssetsTableProps) {
  const { t } = useTranslation();
  if (isLoading) {
    return (
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">{t('Asset')}</TableHead>
              <TableHead>{t('Value')}</TableHead>
              <TableHead>{t('24h Change')}</TableHead>
              <TableHead className="text-right">{t('Allocation')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 3 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-md" />
                    <div>
                      <Skeleton className="h-4 w-20 mb-1" />
                      <Skeleton className="h-3 w-10" />
                    </div>
                  </div>
                </TableCell>
                <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-col items-end gap-1">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-1 w-20" />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (!portfolioAssets || portfolioAssets.length === 0) {
    return (
      <div className="flex h-[200px] w-full items-center justify-center rounded-lg border border-dashed p-4 text-center">
          <p className="text-muted-foreground">{t('You have no assets in your portfolio yet.')}</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[250px]">{t('Asset')}</TableHead>
                <TableHead>{t('Value')}</TableHead>
                <TableHead>{t('24h Change')}</TableHead>
                <TableHead className="text-right">{t('Allocation')}</TableHead>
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
