'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ADMIN_EMAIL } from '@/lib/constants';
import { Skeleton } from '@/components/ui/skeleton';
import { AdminConsoleHeader } from '@/components/admin-console/header';
import { LanguageSelector } from '@/components/language-selector';
import { useTranslation } from '@/context/translation-context';

export default function AdminConsoleLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    // If auth state is loaded and there is no user or the user is not the admin, redirect away.
    if (!isUserLoading && (!user || user.email !== ADMIN_EMAIL)) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  // While checking user's auth status, show a loading skeleton.
  if (isUserLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <header className="flex h-14 items-center gap-4 border-b bg-background/60 px-4 md:px-6 sticky top-0 z-30 backdrop-blur-sm">
          <Skeleton className="h-6 w-40" />
          <div className="flex-1" />
          <Skeleton className="h-9 w-9 rounded-full" />
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          <Skeleton className="h-96 w-full" />
        </main>
      </div>
    );
  }

  // If the user is loaded but not the admin, they will be redirected by the useEffect.
  // Render null to avoid flashing unauthorized content.
  if (!user || user.email !== ADMIN_EMAIL) {
    return null;
  }
  
  // If we reach here, the user is the authenticated admin. Render the admin console.
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AdminConsoleHeader />
       <div className="flex justify-end p-4 border-b">
        <LanguageSelector />
      </div>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        {children}
      </main>
    </div>
  );
}
