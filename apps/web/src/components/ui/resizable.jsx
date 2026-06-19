import React from 'react';
import { cn } from '@/lib/utils';

// resizable component — add full implementation as needed
export function Resizable({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
