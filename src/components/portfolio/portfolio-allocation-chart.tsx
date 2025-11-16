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
import { portfolioAssets } from "@/lib/data"
import { formatPercentage } from "@/lib/utils"

const chartData = portfolioAssets.map(asset => ({
    name: asset.ticker,
    value: asset.value,
    fill: `hsl(var(--chart-${Object.keys(chartConfig).length % 5 + 1}))`,
}));

const chartConfig = portfolioAssets.reduce((acc, asset) => {
    acc[asset.ticker] = {
        label: asset.ticker,
        color: `hsl(var(--chart-${Object.keys(acc).length % 5 + 1}))`
    }
    return acc;
}, {} as ChartConfig);


export function PortfolioAllocationChart() {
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
