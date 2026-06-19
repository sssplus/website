import React from 'react';
import { cn } from '@/lib/utils';

// context-menu component — add full implementation as needed
export function ContextMenu({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
