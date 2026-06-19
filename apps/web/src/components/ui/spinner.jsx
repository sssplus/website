import React from 'react';
import { cn } from '@/lib/utils';

const Spinner = ({ className, size = 'md', ...props }) => {
  const sizes = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-8 w-8' };
  return (
    <div
      className={cn('animate-spin rounded-full border-2 border-current border-t-transparent', sizes[size], className)}
      role='status'
      aria-label='Loading'
      {...props}
    />
  );
};

export { Spinner };
