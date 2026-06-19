import React from 'react';
import { cn } from '@/lib/utils';

// input-otp component — add full implementation as needed
export function InputOtp({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}
