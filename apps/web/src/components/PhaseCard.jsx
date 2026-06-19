import React from 'react';
import { cn } from '@/lib/utils';

const PhaseCard = ({ phase, title, description, className }) => {
  return (
    <div className={cn('relative bg-white border-2 border-gray-200 p-6 hover:border-[#FF5722] transition-colors', className)}>
      <div className='absolute -top-4 left-6 w-8 h-8 bg-[#FF5722] flex items-center justify-center'>
        <span className='text-white text-sm font-bold'>{phase}</span>
      </div>
      <div className='mt-2'>
        <h3 className='text-lg font-bold text-[#003366] mb-3'>{title}</h3>
        <p className='text-gray-600 leading-relaxed text-sm'>{description}</p>
      </div>
    </div>
  );
};

export default PhaseCard;
