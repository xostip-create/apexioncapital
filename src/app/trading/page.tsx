'use client';

import * as React from 'react';
import { AuthLayout } from "@/components/auth-layout";
import { PerformanceHistoryChart } from "@/components/trading/performance-history-chart";
import { TradeHistoryTable } from "@/components/trading/trade-history-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { Activity, Percent, Target, TrendingUp } from "lucide-react";
import { useDoc, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from '@/context/translation-context';

interface UserProfile {
  totalPL?: number;
  winRate?: number;
  portfolioValue?: number;
}

export default function TradingPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { t } = useTranslation();

  const userProfileRef = useMemoFirebase(
    () => (user ? doc(firestore, "users", user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile, isLoading } = useDoc<UserProfile>(userProfileRef);

  const totalPL = userProfile?.totalPL ?? 0;
  const winRate = userProfile?.winRate ?? 0;
  const portfolioValue = userProfile?.portfolioValue ?? 0;
  const roi = portfolioValue > 0 && totalPL ? (totalPL / (portfolioValue - totalPL)) * 100 : 0;
  const tradesThisMonth = 0; // This data would need to be calculated from trades collection

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('Total P/L')}</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-7 w-24" /> : <div className={`text-2xl font-bold ${totalPL >= 0 ? 'text-accent' : 'text-destructive'}`}>{formatCurrency(totalPL)}</div>}
              <p className="text-xs text-muted-foreground">{t('All-time profit and loss')}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('Win Rate')}</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-7 w-24" /> : <div className="text-2xl font-bold">{winRate.toFixed(2)}%</div>}
              <p className="text-xs text-muted-foreground">{t('Based on closed trades')}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('Annualized ROI')}</CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-7 w-24" /> : <div className="text-2xl font-bold">{roi.toFixed(2)}%</div>}
              <p className="text-xs text-muted-foreground">{t('Return on investment')}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('Trades This Month')}</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tradesThisMonth}</div>
              <p className="text-xs text-muted-foreground">{t('Total executed trades')}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="space-y-6 mt-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('Performance History')}</CardTitle>
            <CardDescription>{t('Daily profit/loss and portfolio value over the last 30 days.')}</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[600px]">
              <PerformanceHistoryChart />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t('Trade History')}</CardTitle>
            <CardDescription>{t('A log of the most recent trading activities.')}</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[600px]">
              <TradeHistoryTable />
            </div>
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  );
}
