'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserManagementTable } from '@/components/admin-console/user-management-table';
import { useTranslation } from '@/context/translation-context';

export default function AdminConsolePage() {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('User Management')}</CardTitle>
        <CardDescription>{t('View user details and manage their account balances.')}</CardDescription>
      </CardHeader>
      <CardContent>
        <UserManagementTable />
      </CardContent>
    </Card>
  );
}
