import React from 'react';
import { cn } from '@/lib/utils';

// menubar component — add full implementation as needed
export function Menubar({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
