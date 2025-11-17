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
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';

const userProfileSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email(),
  balance: z.coerce.number().min(0, { message: 'Balance must be a positive number.' }),
  status: z.enum(['Active', 'Inactive', 'Pending']),
  role: z.enum(['SuperAdmin', 'User']),
  portfolioValue: z.coerce.number().min(0, { message: 'Portfolio value must be a positive number.' }),
  totalPL: z.coerce.number(),
  winRate: z.coerce.number().min(0).max(100),
  pl24h: z.coerce.number(),
  annualizedROI: z.coerce.number(),
  tradesThisMonth: z.coerce.number().int(),
});

type UserProfile = z.infer<typeof userProfileSchema>;

export default function EditUserPage() {
  const params = useParams();
  const userId = params.userId as string;
  
  const firestore = useFirestore();
  const { t } = useTranslation();
  const { toast } = useToast();
  const router = useRouter();

  const userDocRef = useMemoFirebase(
    () => (firestore && userId ? doc(firestore, 'users', userId) : null),
    [firestore, userId]
  );
  const { data: user, isLoading: isUserLoading } = useDoc<UserProfile>(userDocRef);

  const form = useForm<UserProfile>({
    resolver: zodResolver(userProfileSchema),
    defaultValues: {
      name: '',
      email: '',
      balance: 0,
      status: 'Pending',
      role: 'User',
      portfolioValue: 0,
      totalPL: 0,
      winRate: 0,
      pl24h: 0,
      annualizedROI: 0,
      tradesThisMonth: 0,
    },
  });

  React.useEffect(() => {
    if (user) {
      form.reset(user);
    }
  }, [user, form]);

  async function onSubmit(values: UserProfile) {
    if (!userDocRef) return;
    try {
      await updateDoc(userDocRef, values);
      toast({
        title: t('User Updated'),
        description: t('The details for {userName} have been successfully updated.', { userName: values.name }),
      });
      router.push('/admin-console');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('Update Failed'),
        description: error.message || t('Could not update user details. Check permissions.'),
      });
    }
  }
  
  if (isUserLoading) {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <Skeleton className="h-9 w-64" />
                <div className="flex items-center gap-2 ml-auto">
                    <Skeleton className="h-9 w-20" />
                    <Skeleton className="h-9 w-24" />
                </div>
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-full max-w-lg" />
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div className="space-y-2" key={i}>
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
  }

  if (!user) {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                <CardTitle>{t('User Not Found')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-center">
                    <p className="text-muted-foreground">
                        Could not find a user with the specified ID.
                    </p>
                    <Button asChild variant="link" className="px-0">
                        <Link href="/admin-console">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        {t('Return to User Management')}
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight">{t('Edit {userName}', { userName: user.name })}</h1>
          <div className="flex items-center gap-2 ml-auto">
            <Button variant="outline" asChild>
              <Link href="/admin-console">{t('Cancel')}</Link>
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('Save changes')}
            </Button>
          </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{t('User Profile')}</CardTitle>
                <CardDescription>{t("Modify the user's core profile information.")}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{t('Name')}</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{t('Email')}</FormLabel>
                        <FormControl>
                            <Input {...field} disabled />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{t('Dashboard Section')}</CardTitle>
                <CardDescription>{t("Edit values displayed on the user's main dashboard.")}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <FormField
                    control={form.control}
                    name="balance"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('Total Balance')}</FormLabel>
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
                    name="pl24h"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('24h P/L')}</FormLabel>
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
            </CardContent>
        </Card>
        
         <Card>
            <CardHeader>
                <CardTitle>{t('Trading Section')}</CardTitle>
                <CardDescription>{t("Edit values related to the user's trading performance.")}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                 <FormField
                    control={form.control}
                    name="annualizedROI"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('Annualized ROI')}</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} />
                        </FormControl>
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
                        <Input type="number" {...field} />
                        </FormControl>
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
