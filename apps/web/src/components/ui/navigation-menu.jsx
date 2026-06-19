import React from 'react';
import { cn } from '@/lib/utils';

// navigation-menu component — add full implementation as needed
export function NavigationMenu({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
