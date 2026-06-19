import React from 'react';
import { cn } from '@/lib/utils';

// collapsible component — add full implementation as needed
export function Collapsible({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
