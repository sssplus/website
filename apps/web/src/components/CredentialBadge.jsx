import React from 'react';
import { cn } from '@/lib/utils';

const CredentialBadge = ({ icon: Icon, title, subtitle, className }) => {
  return (
    <div className={cn('flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 shadow-sm', className)}>
      {Icon && (
        <div className='flex-shrink-0 w-10 h-10 bg-[#003366] flex items-center justify-center rounded-md'>
          <Icon className='w-5 h-5 text-white' />
        </div>
      )}
      <div>
        <p className='text-sm font-semibold text-[#003366]'>{title}</p>
        {subtitle && <p className='text-xs text-gray-500'>{subtitle}</p>}
      </div>
    </div>
  );
};

export default CredentialBadge;
