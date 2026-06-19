import React from 'react';
import { cn } from '@/lib/utils';

// hover-card component — add full implementation as needed
export function HoverCard({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
