'use client';

import { useLinkStatus } from 'next/link';
import { preload } from 'react-dom';
import { TrackedLink } from './TrackedLink';
import { PRINT_SIZES } from '@/lib/print-sizes';

function PrintPending() {
  const { pending } = useLinkStatus();
  return pending ? (
    <span aria-hidden data-print-pending className="absolute inset-0 z-10 bg-bg/40 pointer-events-none motion-safe:animate-pulse" />
  ) : null;
}

/** The card and gallery use the same warm print, at different responsive widths. */
export function PrintLink({ children, className, ...props }: React.ComponentProps<typeof TrackedLink>) {
  return (
    <TrackedLink
      {...props}
      className={`relative ${className ?? ''}`}
      onClick={event => {
        props.onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const print = event.currentTarget.querySelector('img');
        if (print?.srcset) {
          preload(print.src, { as: 'image', imageSrcSet: print.srcset, imageSizes: PRINT_SIZES, fetchPriority: 'high' });
        }
      }}
    >
      {children}
      <PrintPending />
    </TrackedLink>
  );
}
