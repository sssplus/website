import React from 'react';
import { cn } from '@/lib/utils';

// command component — add full implementation as needed
export function Command({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
