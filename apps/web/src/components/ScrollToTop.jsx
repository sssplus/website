import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ChevronUp } from 'lucide-react';

const ScrollToTop = ({ className }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        'fixed bottom-8 right-8 z-50 w-10 h-10 bg-[#FF5722] text-white flex items-center justify-center shadow-lg hover:bg-[#E64A19] transition-colors',
        className
      )}
      aria-label='Scroll to top'
    >
      <ChevronUp className='w-5 h-5' />
    </button>
  );
};

export default ScrollToTop;
