"use client"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { balanceHistory } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

const chartConfig = {
  balance: {
    label: "Balance",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function BalanceChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <AreaChart
        accessibilityLayer
        data={balanceHistory}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => {
            const date = new Date(value)
            return date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          }}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent 
            formatter={(value) => formatCurrency(value as number)}
            indicator="dot" 
          />}
        />
        <defs>
          <linearGradient id="fillBalance" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="hsl(var(--accent))"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="hsl(var(--accent))"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="balance"
          type="natural"
          fill="url(#fillBalance)"
          stroke="hsl(var(--accent))"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  )
}
