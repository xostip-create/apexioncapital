'use client';

import { AuthLayout } from "@/components/auth-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BalanceChart } from "@/components/dashboard/balance-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, CircleDollarSign } from "lucide-react";
import { useDoc, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "@/context/translation-context";

interface UserProfile {
  name: string;
  email: string;
  balance: number;
  status: string;
  portfolioValue?: number;
  totalPL?: number;
  pl24h?: number;
}

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { t } = useTranslation();

  const userProfileRef = useMemoFirebase(
    () => (user ? doc(firestore, "users", user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile, isLoading } = useDoc<UserProfile>(userProfileRef);

  const portfolioValue = userProfile?.portfolioValue ?? 0;
  const pl24h = userProfile?.pl24h ?? 0;
  const pl24h_percent = portfolioValue > 0 && pl24h ? (pl24h / (portfolioValue - pl24h)) * 100 : 0;
  const totalPl = userProfile?.totalPL ?? 0;
  const totalPl_percent = portfolioValue > 0 && totalPl ? (totalPl / (portfolioValue - totalPl)) * 100 : 0;
  
  const totalBalance = userProfile?.balance ?? 0;

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('Total Balance')}</CardTitle>
              <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-3/4" />
              ) : (
                <div className="text-2xl font-bold">{formatCurrency(totalBalance)}</div>
              )}
              <p className="text-xs text-muted-foreground">
                {t('Your entire account value')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t('Portfolio Value')}
              </CardTitle>
              <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                  <Skeleton className="h-8 w-3/4" />
                ) : (
                  <div className="text-2xl font-bold">
                    {formatCurrency(portfolioValue)}
                  </div>
              )}
              <p className="text-xs text-muted-foreground">
                {t('Sum of all your investments')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('24h P/L')}</CardTitle>
              {pl24h >= 0 ? (
                <ArrowUpRight className="h-4 w-4 text-accent" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-destructive" />
              )}
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-3/4" />
              ) : (
                <>
                  <div className={`text-2xl font-bold ${pl24h >= 0 ? 'text-accent' : 'text-destructive'}`}>
                    {pl24h >= 0 ? '+' : ''}{formatCurrency(pl24h)}
                  </div>
                  <p className={`text-xs ${pl24h >= 0 ? 'text-accent/80' : 'text-destructive/80'}`}>
                    {t('{percentage}% vs last day', { percentage: pl24h_percent.toFixed(2) })}
                  </p>
                </>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('Total P/L')}</CardTitle>
              {totalPl >= 0 ? (
                <ArrowUpRight className="h-4 w-4 text-accent" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-destructive" />
              )}
            </CardHeader>
            <CardContent>
               {isLoading ? (
                  <Skeleton className="h-8 w-3/4" />
                ) : (
                  <>
                    <div className={`text-2xl font-bold ${totalPl >= 0 ? 'text-accent' : 'text-destructive'}`}>
                      {totalPl >= 0 ? '+' : ''}{formatCurrency(totalPl)}
                    </div>
                    <p className={`text-xs ${totalPl >= 0 ? 'text-accent/80' : 'text-destructive/80'}`}>
                      {totalPl >= 0 ? '+' : ''}{t('{percentage}% all-time', { percentage: totalPl_percent.toFixed(2) })}
                    </p>
                  </>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>{t('Balance History')}</CardTitle>
              <CardDescription>
                {t('A summary of your account value over the last 30 days.')}
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <BalanceChart />
            </CardContent>
          </Card>
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>{t('Recent Transactions')}</CardTitle>
              <CardDescription>
                {t('Your most recent deposits and withdrawals.')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecentTransactions />
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthLayout>
  );
}
