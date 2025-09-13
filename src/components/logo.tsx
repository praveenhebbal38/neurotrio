
'use client';

import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function Logo({ className }: { className?: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // When mounted on client, now we can show the UI
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Render a placeholder or null on the server to avoid mismatch
    return (
        <div className={cn('flex items-center gap-2', className)}>
            <div className="bg-primary p-2 rounded-md">
                <span className="text-xl font-bold text-primary-foreground">NT</span>
            </div>
            <span className='text-xl font-bold'>NeuroTrio</span>
        </div>
    )
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="bg-primary p-2 rounded-md">
        <span className="text-xl font-bold text-primary-foreground">NT</span>
      </div>
      <span className={cn('text-xl font-bold', {
        'text-sidebar-foreground': resolvedTheme !== 'light',
        'text-foreground': resolvedTheme === 'light'
      })}>NeuroTrio</span>
    </div>
  );
}
