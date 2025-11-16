import { Header } from "@/components/header";
import { PortfolioAllocationChart } from "@/components/portfolio/portfolio-allocation-chart";
import { PortfolioAssetsTable } from "@/components/portfolio/portfolio-assets-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { portfolioAssets } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function PortfolioPage() {
  const totalValue = portfolioAssets.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <>
      <Header title="Portfolio" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Total Value</CardTitle>
                <CardDescription>The current total value of your portfolio.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{formatCurrency(totalValue)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Allocation</CardTitle>
                <CardDescription>How your investments are distributed.</CardDescription>
              </CardHeader>
              <CardContent>
                <PortfolioAllocationChart />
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
                    <PortfolioAssetsTable />
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
