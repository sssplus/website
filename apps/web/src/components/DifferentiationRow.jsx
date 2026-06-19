import React from 'react';
import { cn } from '@/lib/utils';

const DifferentiationRow = ({ icon: Icon, title, description, className }) => {
  return (
    <div className={cn('flex items-start gap-4 py-6 border-b border-gray-100 last:border-0', className)}>
      {Icon && (
        <div className='flex-shrink-0 w-12 h-12 bg-[#FF5722] flex items-center justify-center'>
          <Icon className='w-6 h-6 text-white' />
        </div>
      )}
      <div>
        <h3 className='text-lg font-bold text-[#003366] mb-1'>{title}</h3>
        <p className='text-gray-600 leading-relaxed'>{description}</p>
      </div>
    </div>
  );
};

export default DifferentiationRow;
