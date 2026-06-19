import React from 'react';
import { cn } from '@/lib/utils';

// empty component — add full implementation as needed
export function Empty({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
