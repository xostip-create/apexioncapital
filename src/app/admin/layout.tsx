'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ADMIN_EMAIL } from '@/lib/constants';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { AdminSidebarNav } from '@/components/admin/sidebar-nav';
import { AdminHeader } from '@/components/admin/header';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If the user data has loaded and there's no user or the user is not the admin,
    // redirect to the admin login page.
    if (!isUserLoading && (!user || user.email !== ADMIN_EMAIL)) {
      router.push('/admin/login');
    }
  }, [user, isUserLoading, router]);

  // While checking the user's auth status, show a loading skeleton.
  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-full h-full flex items-center justify-center p-4">
          <div className="w-full max-w-sm space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </div>
    );
  }

  // If the user is loaded but is not the admin, they will be redirected by the useEffect.
  // Render null in the meantime to avoid flashing unauthorized content.
  if (!user || user.email !== ADMIN_EMAIL) {
    return null;
  }
  
  // If we reach here, the user is the authenticated admin. Render the full admin layout.
  return (
    <SidebarProvider>
      <Sidebar>
        <AdminSidebarNav />
      </Sidebar>
      <SidebarInset>
        <AdminHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}