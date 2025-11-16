'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { LogOut } from 'lucide-react';
import { doc } from 'firebase/firestore';
import { getAuth, signOut } from 'firebase/auth';
import { Skeleton } from '@/components/ui/skeleton';

interface UserProfile {
  role?: 'SuperAdmin' | 'User';
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userProfileRef = useMemoFirebase(
    () => (user && firestore ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);
  
  const isLoading = isUserLoading || isProfileLoading;
  
  useEffect(() => {
    // If loading is finished and there's no user, or the user is not a SuperAdmin, redirect to login.
    if (!isLoading && (!user || userProfile?.role !== 'SuperAdmin')) {
      router.push('/admin/login');
    }
  }, [isLoading, user, userProfile, router]);
  
  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    router.push('/admin/login');
  };
  
  // While loading, show a skeleton layout.
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-6 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-semibold">Admin Panel</span>
          </div>
          <Skeleton className="h-8 w-24" />
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="flex items-center justify-center">
                <p>Loading...</p>
            </div>
        </main>
      </div>
    );
  }
  
  // If the user is a SuperAdmin, show the layout. Otherwise, they will be redirected by the useEffect.
  // We can return null or a loading indicator while the redirect happens to prevent content flash.
  if (userProfile?.role !== 'SuperAdmin') {
    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <p>Redirecting...</p>
        </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-6 backdrop-blur-sm">
        <div className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-semibold">Admin Panel</span>
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </header>
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
