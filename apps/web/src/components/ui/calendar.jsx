import React from 'react';
import { cn } from '@/lib/utils';

// calendar component — add full implementation as needed
export function Calendar({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
