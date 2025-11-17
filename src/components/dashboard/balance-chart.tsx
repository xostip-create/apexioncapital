"use client"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase"
import { formatCurrency } from "@/lib/utils"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { Skeleton } from "../ui/skeleton"
import { useTranslation } from "@/context/translation-context"
import { useMemo } from "react"

type BalanceHistoryEntry = {
  date: string;
  balance: number;
};

export function BalanceChart() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { t } = useTranslation();

  const balanceHistoryRef = useMemoFirebase(
    () => user ? collection(firestore, "users", user.uid, "balanceHistory") : null,
    [user, firestore]
  );

  const balanceHistoryQuery = useMemoFirebase(
    () => balanceHistoryRef ? query(balanceHistoryRef, orderBy("date", "desc"), limit(30)) : null,
    [balanceHistoryRef]
  );

  const { data: balanceHistory, isLoading } = useCollection<BalanceHistoryEntry>(balanceHistoryQuery);

  const sortedHistory = useMemo(
      () => balanceHistory ? [...balanceHistory].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) : [],
      [balanceHistory]
  );
  
  const chartConfig = {
    balance: {
      label: t("Balance"),
      color: "hsl(var(--accent))",
    },
  } satisfies ChartConfig

  if (isLoading) {
    return <Skeleton className="h-[200px] w-full" />
  }

  if (!balanceHistory || balanceHistory.length === 0) {
    return (
      <div className="flex min-h-[200px] w-full items-center justify-center rounded-lg border border-dashed p-4 text-center">
        <p className="text-muted-foreground">{t('No balance history yet. Check back later!')}</p>
      </div>
    );
  }


  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <AreaChart
        accessibilityLayer
        data={sortedHistory}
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
