import { AuthLayout } from "@/components/auth-layout";
import { UserTable } from "@/components/management/user-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function ManagementPage() {
  return (
    <AuthLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>User Accounts</CardTitle>
              <CardDescription>Manage user profiles, balances, and permissions.</CardDescription>
            </div>
            <Button className="w-full sm:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" /> Create User
            </Button>
          </CardHeader>
          <CardContent>
            <div className="relative w-full overflow-auto">
              <UserTable />
            </div>
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  );
}
