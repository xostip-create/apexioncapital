"use client"

import { Bar, ComposedChart, Line, XAxis, YAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { formatCurrency } from "@/lib/utils"
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { Skeleton } from "../ui/skeleton"
import { useTranslation } from "@/context/translation-context"
import { useMemo } from "react"

type TradingPerformance = {
  date: string;
  profit: number;
  portfolioValue: number;
};

export function PerformanceHistoryChart() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { t } = useTranslation();

  const performanceRef = useMemoFirebase(
    () => user ? collection(firestore, 'users', user.uid, 'tradingPerformance') : null,
    [user, firestore]
  );
  const performanceQuery = useMemoFirebase(
    () => performanceRef ? query(performanceRef, orderBy("date", "desc"), limit(30)) : null,
    [performanceRef]
  );
  const { data: tradingPerformance, isLoading } = useCollection<TradingPerformance>(performanceQuery);
  const sortedPerformance = useMemo(
    () => tradingPerformance ? [...tradingPerformance].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) : [],
    [tradingPerformance]
  );
  
  const chartConfig = {
    portfolioValue: {
      label: t("Portfolio Value"),
      color: "hsl(var(--accent))",
    },
    profit: {
      label: t("Daily P/L"),
      color: "hsl(var(--secondary))",
    },
  } satisfies ChartConfig

  if (isLoading) {
    return <Skeleton className="h-[350px] w-full" />
  }

  if (!sortedPerformance || sortedPerformance.length === 0) {
    return (
        <div className="flex h-[350px] w-full items-center justify-center rounded-lg border border-dashed p-4 text-center">
            <p className="text-muted-foreground">{t('No performance data yet. Start trading to see your history.')}</p>
        </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="h-[350px] w-full">
      <ComposedChart data={sortedPerformance}>
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => {
            const date = new Date(value);
            return date.toLocaleDateString("en-US", { month: 'short', day: 'numeric' });
          }}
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
