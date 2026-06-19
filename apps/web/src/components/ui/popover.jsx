import React from 'react';
import { cn } from '@/lib/utils';

// popover component — add full implementation as needed
export function Popover({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
