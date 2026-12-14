'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';

export function TrackNotFound() {
  const pathname = usePathname();

  useEffect(() => {
    track('404', { path: pathname, referrer: document.referrer || 'direct' });
  }, [pathname]);

  return null;
}
