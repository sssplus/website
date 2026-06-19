import React from 'react';
import { cn } from '@/lib/utils';

// pagination component — add full implementation as needed
export function Pagination({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
