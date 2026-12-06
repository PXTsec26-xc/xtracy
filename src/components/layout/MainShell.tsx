'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { GlobalSafetyBar } from '@/components/layout/GlobalSafetyBar';

export const MainShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const showSafetyBar =
    pathname.startsWith('/global-safety') ||
    pathname.startsWith('/womens-safety') ||
    pathname.startsWith('/emergency');

  return (
    <>
      {showSafetyBar && <GlobalSafetyBar />}
      <main
        id="main-content"
        className={
          isHome
            ? 'flex-1 w-full'
            : 'flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8'
        }
      >
        {children}
      </main>
    </>
  );
};
