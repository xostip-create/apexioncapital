'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { formatCurrency } from '@/lib/utils';
import { useTranslation } from '@/context/translation-context';
import Link from 'next/link';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  balance: number;
  status: string;
  role: string;
  portfolioValue?: number;
  totalPL?: number;
  winRate?: number;
}

export function UserManagementTable() {
  const firestore = useFirestore();
  const { t } = useTranslation();
  const usersCollectionRef = useMemoFirebase(
    () => (firestore ? collection(firestore, 'users') : null),
    [firestore]
  );
  const { data: users, isLoading } = useCollection<UserProfile>(usersCollectionRef);

  if (isLoading) {
    return (
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('Name')}</TableHead>
              <TableHead>{t('Email')}</TableHead>
              <TableHead>{t('Balance')}</TableHead>
              <TableHead>{t('Status')}</TableHead>
              <TableHead>{t('Role')}</TableHead>
              <TableHead className="text-right">{t('Actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell>
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-40" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell className="text-right">
                  <Skeleton className="h-8 w-24 ml-auto" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }
  
  if (!users || users.length === 0) {
    return (
         <div className="flex h-[200px] w-full items-center justify-center rounded-lg border border-dashed p-4 text-center">
            <p className="text-muted-foreground">{t('No users found in the database.')}</p>
        </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('Name')}</TableHead>
            <TableHead>{t('Email')}</TableHead>
            <TableHead>{t('Balance')}</TableHead>
            <TableHead>{t('Status')}</TableHead>
            <TableHead>{t('Role')}</TableHead>
            <TableHead className="text-right">{t('Actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{formatCurrency(user.balance)}</TableCell>
              <TableCell>{t(user.status)}</TableCell>
              <TableCell>{t(user.role)}</TableCell>
              <TableCell className="text-right">
                 <Button asChild size="sm">
                  <Link href={`/admin-console/edit-user/${user.id}`}>{t('Edit User')}</Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
