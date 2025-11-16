'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { getAuth, signOut } from 'firebase/auth';
import { Logo } from '@/components/logo';
import { LogOut } from 'lucide-react';

const ADMIN_UID = "gHZ9n7s2b9X8fJ2kP3s5t8YxVOE2";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && (!user || user.uid !== ADMIN_UID)) {
      router.push('/admin/login');
    }
  }, [user, isUserLoading, router]);

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    router.push('/admin/login');
  };

  if (isUserLoading || !user || user.uid !== ADMIN_UID) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>Loading or redirecting...</p>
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
