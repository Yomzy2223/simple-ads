'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/app/_providers/auth-provider';
import { Sidebar } from './_components/sidebar';
import { Header } from './_components/header';
import { PageLoader } from '@/app/_components/loading-spinner';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }

    // Redirect to correct dashboard based on role
    if (!isLoading && isAuthenticated && user) {
      const isBrandRoute = pathname.startsWith('/brand');
      const isCreatorRoute = pathname.startsWith('/creator');

      if (user.role === 'brand' && isCreatorRoute) {
        router.push('/brand/dashboard');
      } else if (user.role === 'creator' && isBrandRoute) {
        router.push('/creator/dashboard');
      }
    }
  }, [isLoading, isAuthenticated, user, pathname, router]);

  if (isLoading || !isAuthenticated || !user) {
    return <PageLoader />;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar role={user.role} />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="container mx-auto p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
