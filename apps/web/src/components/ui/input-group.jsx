import React from 'react';
import { cn } from '@/lib/utils';

// input-group component — add full implementation as needed
export function InputGroup({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
