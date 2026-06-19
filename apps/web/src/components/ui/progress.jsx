import React from 'react';
import { cn } from '@/lib/utils';

// progress component — add full implementation as needed
export function Progress({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
