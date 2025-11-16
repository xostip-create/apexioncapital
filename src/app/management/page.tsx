"use client";

import { AuthLayout } from "@/components/auth-layout";
import { UserTable } from "@/components/management/user-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useUser } from "@/firebase";
import { PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ADMIN_UID = "gHZ9n7s2b9X8fJ2kP3s5t8YxVOE2";

export default function ManagementPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && user?.uid !== ADMIN_UID) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || user?.uid !== ADMIN_UID) {
    return (
      <AuthLayout>
        <div className="flex items-center justify-center h-full">
          <p>Loading or unauthorized...</p>
        </div>
      </AuthLayout>
    );
  }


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
