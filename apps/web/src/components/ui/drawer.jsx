import React from 'react';
import { cn } from '@/lib/utils';

// drawer component — add full implementation as needed
export function Drawer({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
