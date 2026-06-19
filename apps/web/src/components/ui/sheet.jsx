import React from 'react';
import { cn } from '@/lib/utils';

// sheet component — add full implementation as needed
export function Sheet({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
