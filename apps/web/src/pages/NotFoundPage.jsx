import React from 'react';
import { Button } from '@/components/ui/button';

const NotFoundPage = () => {
  return (
    <section className='min-h-screen flex items-center justify-center bg-white'>
      <div className='text-center px-4'>
        <p className='text-[#FF5722] font-semibold text-lg mb-4'>404</p>
        <h1 className='text-4xl md:text-5xl font-bold text-[#003366] mb-6'>Page not found</h1>
        <p className='text-gray-600 text-lg mb-8 max-w-md mx-auto'>
          Sorry, we couldn't find the page you're looking for.
        </p>
        <Button
          asChild
          className='bg-[#FF5722] hover:bg-[#E64A19] text-white px-8 py-4'
        >
          <a href='/'>Go back home</a>
        </Button>
      </div>
    </section>
  );
};

export default NotFoundPage;
