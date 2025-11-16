'use client';

import { AuthLayout } from "@/components/auth-layout";
import { PortfolioAllocationChart } from "@/components/portfolio/portfolio-allocation-chart";
import { PortfolioAssetsTable } from "@/components/portfolio/portfolio-assets-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { formatCurrency } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export type Asset = {
  id: string;
  name: string;
  ticker: string;
  category: string;
  value: number;
  allocation: number;
  change: number;
  icon: string;
};

export default function PortfolioPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const assetsRef = useMemoFirebase(
    () => (user ? collection(firestore, "users", user.uid, "assets") : null),
    [user, firestore]
  );
  const { data: portfolioAssets, isLoading } = useCollection<Asset>(assetsRef);

  const totalValue = useMemoFirebase(
    () => portfolioAssets?.reduce((sum, asset) => sum + asset.value, 0) ?? 0,
    [portfolioAssets]
  );
  
  return (
    <AuthLayout>
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Total Value</CardTitle>
                <CardDescription>The current total value of your portfolio.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <Skeleton className="h-8 w-3/4" />
                ) : (
                  <p className="text-3xl font-bold">{formatCurrency(totalValue)}</p>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Allocation</CardTitle>
                <CardDescription>How your investments are distributed.</CardDescription>
              </CardHeader>
              <CardContent>
                <PortfolioAllocationChart portfolioAssets={portfolioAssets} isLoading={isLoading} />
              </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-5">
            <Card>
                <CardHeader>
                    <CardTitle>Your Assets</CardTitle>
                    <CardDescription>A detailed list of all assets in your portfolio.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PortfolioAssetsTable portfolioAssets={portfolioAssets} isLoading={isLoading} />
                </CardContent>
            </Card>
        </div>
      </div>
    </AuthLayout>
  );
}
