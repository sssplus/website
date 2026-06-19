import React from 'react';
import { cn } from '@/lib/utils';

// scroll-area component — add full implementation as needed
export function ScrollArea({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
