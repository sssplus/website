import React from 'react';
import { cn } from '@/lib/utils';

// toggle-group component — add full implementation as needed
export function ToggleGroup({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
