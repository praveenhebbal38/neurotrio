
'use client';

import type { ReactNode } from 'react';

// This is a mock provider for the hackathon.
// It doesn't do anything, but it keeps the structure for future real auth.
export function AuthProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
