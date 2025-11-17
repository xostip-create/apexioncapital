'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/context/translation-context';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const editUserSchema = z.object({
  // Dashboard
  balance: z.preprocess((val) => Number(String(val).replace(/[^0-9.-]+/g, '')), z.number()),
  portfolioValue: z.preprocess((val) => Number(String(val).replace(/[^0-9.-]+/g, '')), z.number()),
  pl24h: z.preprocess((val) => Number(String(val).replace(/[^0-9.-]+/g, '')), z.number()),
  
  // Trading
  totalPL: z.preprocess((val) => Number(String(val).replace(/[^0-9.-]+/g, '')), z.number()),
  winRate: z.preprocess((val) => Number(String(val).replace(/[^0-9.-]+/g, '')), z.number().min(0).max(100)),
  annualizedROI: z.preprocess((val) => Number(String(val).replace(/[^0-9.-]+/g, '')), z.number()),
  tradesThisMonth: z.preprocess((val) => Number(String(val).replace(/[^0-9.-]+/g, '')), z.number().int()),
});

type EditUserFormValues = z.infer<typeof editUserSchema>;

interface UserProfile {
  id: string;
  name: string;
  email: string;
  balance: number;
  portfolioValue?: number;
  totalPL?: number;
  winRate?: number;
  pl24h?: number;
  annualizedROI?: number;
  tradesThisMonth?: number;
}

export default function EditUserPage({ params }: { params: { userId: string } }) {
  const userId = params.userId;
  const firestore = useFirestore();
  const { t } = useTranslation();
  const { toast } = useToast();
  const router = useRouter();
  
  const userDocRef = useMemoFirebase(
    () => (firestore && userId ? doc(firestore, 'users', userId) : null),
    [firestore, userId]
  );

  const { data: user, isLoading: isUserLoading } = useDoc<UserProfile>(userDocRef);

  const form = useForm<EditUserFormValues>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      balance: 0,
      portfolioValue: 0,
      pl24h: 0,
      totalPL: 0,
      winRate: 0,
      annualizedROI: 0,
      tradesThisMonth: 0,
    },
  });

  React.useEffect(() => {
    if (user) {
      form.reset({
        balance: user.balance || 0,
        portfolioValue: user.portfolioValue || 0,
        pl24h: user.pl24h || 0,
        totalPL: user.totalPL || 0,
        winRate: user.winRate || 0,
        annualizedROI: user.annualizedROI || 0,
        tradesThisMonth: user.tradesThisMonth || 0,
      });
    }
  }, [user, form]);

  const handleUpdate = async (values: EditUserFormValues) => {
    if (!userDocRef) return;
    updateDoc(userDocRef, values)
      .then(() => {
        toast({
          title: t('User Updated'),
          description: t('The details for {userName} have been successfully updated.', { userName: user?.name || 'the user' }),
        });
        router.push('/admin-console');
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
  
  if (isUserLoading) {
     return (
      <div className="space-y-6">
        <Skeleton className="h-9 w-48" />
        <Card>
          <CardHeader>
            <Skeleton className="h-7 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
     )
  }

  if (!user) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">{t('User not found')}</h1>
        <p>{t('The user you are looking for does not exist.')}</p>
        <Button asChild variant="link" className="px-0">
            <Link href="/admin-console">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('Return to User Management')}
            </Link>
        </Button>
      </div>
    )
  }


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleUpdate)} className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold">{t('Edit {userName}', { userName: user.name })}</h1>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" asChild>
                    <Link href="/admin-console">{t('Cancel')}</Link>
                </Button>
                <Button type="submit">{t('Save Changes')}</Button>
            </div>
        </div>

        {/* Dashboard Section */}
        <Card>
          <CardHeader>
            <CardTitle>{t('Dashboard Section')}</CardTitle>
            <CardDescription>
              {t("Edit values that appear on the user's main dashboard.")}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="balance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Total Balance')}</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormDescription>{t('The user’s main account balance.')}</FormDescription>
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
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                   <FormDescription>{t('The total value of all investments.')}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="pl24h"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('24h P/L')}</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormDescription>{t("The user's profit or loss in the last 24 hours.")}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        {/* Trading Section */}
        <Card>
          <CardHeader>
            <CardTitle>{t('Trading Section')}</CardTitle>
            <CardDescription>
              {t("Edit statistics related to the user's trading performance.")}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="totalPL"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Total P/L')}</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormDescription>{t('All-time profit and loss.')}</FormDescription>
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
                    <Input type="number" step="0.01" min="0" max="100" {...field} />
                  </FormControl>
                  <FormDescription>{t('The percentage of profitable trades.')}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="annualizedROI"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Annualized ROI (%)')}</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormDescription>{t('The projected annual return on investment.')}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tradesThisMonth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Trades This Month')}</FormLabel>
                  <FormControl>
                    <Input type="number" step="1" {...field} />
                  </FormControl>
                  <FormDescription>{t('Total trades executed in the current month.')}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

      </form>
    </Form>
  );
}
