"use client"

import * as React from "react"
import { Pie, PieChart } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Asset } from "@/app/portfolio/page";
import { Skeleton } from "../ui/skeleton";
import { useTranslation } from "@/context/translation-context";

type PortfolioAllocationChartProps = {
  portfolioAssets: Asset[] | null;
  isLoading: boolean;
};

export function PortfolioAllocationChart({ portfolioAssets, isLoading }: PortfolioAllocationChartProps) {
  const { t } = useTranslation();

  const chartData = React.useMemo(() => {
    if (!portfolioAssets) return [];
    return portfolioAssets.map((asset, index) => ({
        name: asset.ticker,
        value: asset.value,
        fill: `hsl(var(--chart-${index % 5 + 1}))`,
    }));
  }, [portfolioAssets]);

  const chartConfig = React.useMemo(() => {
    if (!portfolioAssets) return {};
    return portfolioAssets.reduce((acc, asset, index) => {
        acc[asset.ticker] = {
            label: asset.ticker,
            color: `hsl(var(--chart-${index % 5 + 1}))`
        }
        return acc;
    }, {} as ChartConfig);
  }, [portfolioAssets]);
  
  if (isLoading) {
    return <Skeleton className="mx-auto aspect-square max-h-[300px] rounded-full" />
  }

  if (!portfolioAssets || portfolioAssets.length === 0) {
    return (
      <div className="flex mx-auto aspect-square max-h-[300px] w-full items-center justify-center rounded-full border-2 border-dashed p-4 text-center">
          <p className="text-muted-foreground text-sm">{t('No asset data to display chart.')}</p>
      </div>
    );
  }

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[300px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          strokeWidth={5}
        />
        <ChartLegend
          content={<ChartLegendContent nameKey="name" />}
          className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
        />
      </PieChart>
    </ChartContainer>
  )
}
