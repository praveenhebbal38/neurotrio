
'use client';

import { MainLayout } from '@/components/main-layout';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  // Mock session for demo purposes
  const status = 'authenticated';

  if (status === 'loading') {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return <MainLayout>{children}</MainLayout>;
}
