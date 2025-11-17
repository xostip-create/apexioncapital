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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { useTranslation } from '@/context/translation-context';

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

const editUserSchema = z.object({
  balance: z.preprocess((val) => Number(val), z.number().min(0)),
  portfolioValue: z.preprocess((val) => Number(val), z.number().min(0)),
  totalPL: z.preprocess((val) => Number(val), z.number()),
  winRate: z.preprocess((val) => Number(val), z.number().min(0).max(100)),
});

function EditUserDialog({ user }: { user: UserProfile }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof editUserSchema>>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      balance: user.balance || 0,
      portfolioValue: user.portfolioValue || 0,
      totalPL: user.totalPL || 0,
      winRate: user.winRate || 0,
    },
  });

  const handleUpdate = async (values: z.infer<typeof editUserSchema>) => {
    const userDocRef = doc(firestore, 'users', user.id);
    updateDoc(userDocRef, values)
        .then(() => {
            toast({
                title: t('User Updated'),
                description: t('The details for {userName} have been successfully updated.', { userName: user.name }),
            });
            setIsOpen(false);
        })
        .catch((error) => {
            const permissionError = new FirestorePermissionError({
                path: userDocRef.path,
                operation: 'update',
                requestResourceData: values,
            });
            errorEmitter.emit('permission-error', permissionError);

            toast({
                variant: 'destructive',
                title: t('Update Failed'),
                description: t('Could not update user details. Check permissions.'),
            });
        });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm">{t('Edit User')}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('Edit {userName}', { userName: user.name })}</DialogTitle>
          <DialogDescription>
            {t("Modify the user's financial details. Click save when you're done.")}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleUpdate)} className="space-y-4">
            <FormField
              control={form.control}
              name="balance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Balance')}</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="portfolioValue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Portfolio Value')}</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="totalPL"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Total P/L')}</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="winRate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Win Rate (%)')}</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="pt-4">
              <DialogClose asChild>
                 <Button variant="outline">{t('Cancel')}</Button>
              </DialogClose>
              <Button type="submit">{t('Save changes')}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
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
                <EditUserDialog user={user} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
