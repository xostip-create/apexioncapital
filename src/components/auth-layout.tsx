'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/sidebar-nav';
import { Header } from '@/components/header';
import { ADMIN_EMAIL } from '@/lib/constants';
import { LanguageSelector } from './language-selector';
import { useTranslation } from '@/context/translation-context';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait until user status is resolved
    }

    if (!user) {
      // If not logged in, redirect to login
      router.push('/login');
    } else if (user.email === ADMIN_EMAIL) {
      // If logged-in user is the admin, redirect away from user pages to the admin console
      router.push('/admin-console');
    }
  }, [user, isUserLoading, router]);

  // While loading, or if the user is an admin who will be redirected, show a loading screen.
  if (isUserLoading || !user || user.email === ADMIN_EMAIL) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>{t('Loading...')}</p>
      </div>
    );
  }
  
  // If we reach here, the user is a logged-in non-admin user.
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
         <div className="flex justify-end p-4 border-b">
          <LanguageSelector />
        </div>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
