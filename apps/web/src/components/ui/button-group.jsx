import React from 'react';
import { cn } from '@/lib/utils';

const ButtonGroup = ({ className, children, ...props }) => (
  <div className={cn('inline-flex rounded-md shadow-sm [&>button:first-child]:rounded-r-none [&>button:last-child]:rounded-l-none [&>button:not(:first-child):not(:last-child)]:rounded-none [&>button:not(:last-child)]:-mr-px', className)} role='group' {...props}>
    {children}
  </div>
);

export { ButtonGroup };
