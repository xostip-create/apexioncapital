import { Header } from "@/components/header";
import { PerformanceHistoryChart } from "@/components/trading/performance-history-chart";
import { TradeHistoryTable } from "@/components/trading/trade-history-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import { Activity, Percent, Target, TrendingUp } from "lucide-react";

export default function TradingPage() {
  const totalPL = 23580.45;
  const winRate = 72.8;
  const roi = 15.2;
  const tradesThisMonth = 142;

  return (
    <>
      <Header title="Trading Performance" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total P/L</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{formatCurrency(totalPL)}</div>
            <p className="text-xs text-muted-foreground">All-time profit and loss</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{winRate}%</div>
            <p className="text-xs text-muted-foreground">Based on closed trades</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Annualized ROI</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{roi}%</div>
            <p className="text-xs text-muted-foreground">Return on investment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trades This Month</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tradesThisMonth}</div>
            <p className="text-xs text-muted-foreground">Total executed trades</p>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance History</CardTitle>
            <CardDescription>Daily profit/loss and portfolio value over the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <PerformanceHistoryChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Trade History</CardTitle>
            <CardDescription>A log of the most recent trading activities.</CardDescription>
          </CardHeader>
          <CardContent>
            <TradeHistoryTable />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
