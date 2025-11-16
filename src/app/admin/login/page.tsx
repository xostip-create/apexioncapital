'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore } from '@/firebase';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/logo';
import { doc, getDoc } from 'firebase/firestore';

const formSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export default function AdminLoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const [isCheckingUser, setIsCheckingUser] = useState(true);

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait until user loading is complete
    }

    if (!user) {
      setIsCheckingUser(false); // No user logged in, safe to show login form
      return;
    }

    if (user && firestore) {
      const userProfileRef = doc(firestore, 'users', user.uid);
      getDoc(userProfileRef).then((docSnap) => {
        if (docSnap.exists() && docSnap.data()?.role === 'SuperAdmin') {
          // It's an admin, redirect to dashboard
          router.push('/admin/dashboard');
        } else {
          // It's a non-admin user, sign them out so an admin can log in
          const auth = getAuth();
          signOut(auth).finally(() => {
            setIsCheckingUser(false);
          });
        }
      }).catch(() => {
         // Error fetching profile, assume not admin and allow login attempt
         setIsCheckingUser(false);
      });
    }
  }, [user, isUserLoading, router, firestore]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const auth = getAuth();
    if (!firestore) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Firestore is not initialized.",
        });
        return;
    }
    try {
      const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
      const userProfileRef = doc(firestore, 'users', userCredential.user.uid);
      const docSnap = await getDoc(userProfileRef);

      if (docSnap.exists() && docSnap.data()?.role === 'SuperAdmin') {
        toast({
          title: 'Admin Login Successful',
          description: 'Welcome to the admin panel.',
        });
        router.push('/admin/dashboard');
      } else {
        // If they logged in but are not an admin, sign them out immediately
        await signOut(auth);
        toast({
          variant: 'destructive',
          title: 'Unauthorized',
          description: 'You are not authorized to access the admin panel.',
        });
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: error.message,
      });
    }
  }
  
  if (isUserLoading || isCheckingUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 flex items-center gap-2">
        <Logo />
        <span className="text-2xl font-semibold">ApexionCapital Admin</span>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Admin Login</CardTitle>
          <CardDescription>Enter your credentials to access the admin panel.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="admin@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
