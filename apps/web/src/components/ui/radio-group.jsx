import React from 'react';
import { cn } from '@/lib/utils';

// radio-group component — add full implementation as needed
export function RadioGroup({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
