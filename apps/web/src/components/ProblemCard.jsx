import React from 'react';
import { cn } from '@/lib/utils';

const ProblemCard = ({ title, description, solution, className }) => {
  return (
    <div className={cn('bg-gray-50 border-l-4 border-[#FF5722] p-6', className)}>
      <h3 className='text-base font-bold text-[#003366] mb-2'>{title}</h3>
      <p className='text-gray-600 text-sm mb-3 leading-relaxed'>{description}</p>
      {solution && (
        <div className='bg-white border border-gray-200 p-3 rounded'>
          <p className='text-xs font-semibold text-[#FF5722] uppercase tracking-wide mb-1'>Our Solution</p>
          <p className='text-gray-700 text-sm'>{solution}</p>
        </div>
      )}
    </div>
  );
};

export default ProblemCard;
