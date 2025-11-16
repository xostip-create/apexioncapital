"use client"

import { Bar, BarChart, ComposedChart, Line, XAxis, YAxis } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { tradingPerformance } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"

const chartConfig = {
  portfolioValue: {
    label: "Portfolio Value",
    color: "hsl(var(--accent))",
  },
  profit: {
    label: "Daily P/L",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig

export function PerformanceHistoryChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[350px] w-full">
      <ComposedChart data={tradingPerformance}>
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          yAxisId="left"
          orientation="left"
          tickFormatter={(value) => formatCurrency(value as number).slice(0, -3)+'k'}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tickFormatter={(value) => formatCurrency(value as number)}
          axisLine={false}
          tickLine={false}
        />
        <ChartTooltip
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="profit" fill="hsl(var(--secondary))" radius={4} yAxisId="left" />
        <Line
          dataKey="portfolioValue"
          type="monotone"
          stroke="hsl(var(--accent))"
          strokeWidth={2}
          dot={false}
          yAxisId="right"
        />
      </ComposedChart>
    </ChartContainer>
  )
}
