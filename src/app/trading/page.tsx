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
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { formatCurrency } from "@/lib/utils";
import { Activity, Percent, Target, TrendingUp } from "lucide-react";
import { useDoc, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { ADMIN_EMAIL } from '@/lib/constants';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface UserProfile {
  totalPL?: number;
  winRate?: number;
  portfolioValue?: number;
}

const tradingFormSchema = z.object({
  totalPL: z.preprocess((val) => Number(val), z.number()),
  winRate: z.preprocess((val) => Number(val), z.number().min(0).max(100)),
  roi: z.preprocess((val) => Number(val), z.number()),
});

export default function TradingPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isEditMode, setIsEditMode] = React.useState(false);

  const userProfileRef = useMemoFirebase(
    () => (user ? doc(firestore, "users", user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile, isLoading } = useDoc<UserProfile>(userProfileRef);
  
  const form = useForm<z.infer<typeof tradingFormSchema>>({
    resolver: zodResolver(tradingFormSchema),
    defaultValues: {
      totalPL: 0,
      winRate: 0,
      roi: 0,
    },
  });

  const totalPL = userProfile?.totalPL ?? 0;
  const winRate = userProfile?.winRate ?? 0;
  const portfolioValue = userProfile?.portfolioValue ?? 0;
  const roi = portfolioValue > 0 && totalPL ? (totalPL / (portfolioValue - totalPL)) * 100 : 0;
  const tradesThisMonth = 0; // This data would need to be calculated from trades collection
  const isAdmin = user?.email === ADMIN_EMAIL;

  React.useEffect(() => {
    if (userProfile) {
      form.reset({
        totalPL: userProfile.totalPL ?? 0,
        winRate: userProfile.winRate ?? 0,
        roi: roi,
      });
    }
  }, [userProfile, roi, form]);

  const handleUpdate = async (values: z.infer<typeof tradingFormSchema>) => {
    if (!userProfileRef) return;
    
    // We only update totalPL and winRate as ROI is derived.
    const updateData = {
        totalPL: values.totalPL,
        winRate: values.winRate
    };

    updateDoc(userProfileRef, updateData)
      .then(() => {
        toast({
          title: 'Trading Stats Updated',
          description: "The user's trading information has been successfully updated.",
        });
        setIsEditMode(false);
      })
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
            path: userProfileRef.path,
            operation: 'update',
            requestResourceData: updateData,
        });
        errorEmitter.emit('permission-error', permissionError);

        toast({
            variant: 'destructive',
            title: 'Update Failed',
            description: 'Could not update trading stats. Check permissions.',
        });
    });
  };

  return (
    <AuthLayout>
      {isAdmin && (
        <div className="flex items-center justify-end space-x-2 mb-4">
          <Switch
            id="edit-mode-switch"
            checked={isEditMode}
            onCheckedChange={setIsEditMode}
          />
          <Label htmlFor="edit-mode-switch">Edit Mode</Label>
        </div>
      )}

      {isEditMode && isAdmin ? (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleUpdate)} className="space-y-6">
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Total P/L</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <FormField
                            control={form.control}
                            name="totalPL"
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Input type="number" {...field} className="text-2xl font-bold h-auto p-0 border-0" />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                             <p className="text-xs text-muted-foreground">All-time profit and loss</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <FormField
                            control={form.control}
                            name="winRate"
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Input type="number" {...field} className="text-2xl font-bold h-auto p-0 border-0" />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <p className="text-xs text-muted-foreground">Based on closed trades</p>
                        </CardContent>
                    </Card>
                    <Card>
                         <CardHeader>
                            <CardTitle className="text-sm font-medium">Annualized ROI</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <FormField
                            control={form.control}
                            name="roi"
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Input type="number" {...field} disabled className="text-2xl font-bold h-auto p-0 border-0 disabled:opacity-100 disabled:cursor-default" />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <p className="text-xs text-muted-foreground">Return on investment (calculated)</p>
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
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsEditMode(false)}>Cancel</Button>
                    <Button type="submit">Save Changes</Button>
                </div>
            </form>
        </Form>
      ) : (
        <div className="space-y-6">
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total P/L</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {isLoading ? <Skeleton className="h-7 w-24" /> : <div className={`text-2xl font-bold ${totalPL >= 0 ? 'text-accent' : 'text-destructive'}`}>{formatCurrency(totalPL)}</div>}
                    <p className="text-xs text-muted-foreground">All-time profit and loss</p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {isLoading ? <Skeleton className="h-7 w-24" /> : <div className="text-2xl font-bold">{winRate.toFixed(2)}%</div>}
                    <p className="text-xs text-muted-foreground">Based on closed trades</p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Annualized ROI</CardTitle>
                    <Percent className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {isLoading ? <Skeleton className="h-7 w-24" /> : <div className="text-2xl font-bold">{roi.toFixed(2)}%</div>}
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
        </div>
      )}

      <div className="space-y-6 mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance History</CardTitle>
            <CardDescription>Daily profit/loss and portfolio value over the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[600px]">
              <PerformanceHistoryChart />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Trade History</CardTitle>
            <CardDescription>A log of the most recent trading activities.</CardDescription>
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
