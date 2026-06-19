import React from 'react';
import { cn } from '@/lib/utils';

// tooltip component — add full implementation as needed
export function Tooltip({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
