import React from 'react';
import { cn } from '@/lib/utils';

// table component — add full implementation as needed
export function Table({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
