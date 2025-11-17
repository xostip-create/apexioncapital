'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserManagementTable } from '@/components/admin-console/user-management-table';

export default function AdminConsolePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
        <CardDescription>View user details and manage their account balances.</CardDescription>
      </CardHeader>
      <CardContent>
        <UserManagementTable />
      </CardContent>
    </Card>
  );
}
