import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home } from 'lucide-react';
import SEO from '@/components/SEO';

const NotFound = () => (
  <>
    <SEO
      title='Page Not Found'
      description='The page you are looking for does not exist. Return to Primebrio Industries homepage.'
      path='/404'
    />
    <section className='min-h-[70vh] bg-[#003366] flex items-center justify-center relative overflow-hidden'>
      <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className='max-w-2xl mx-auto px-4 text-center relative z-10'>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className='font-heading text-9xl font-bold text-[#FF5722]/30 mb-4'>404</div>
          <h1 className='font-heading text-4xl font-bold text-white mb-4'>Page Not Found</h1>
          <p className='text-gray-300 text-lg mb-10'>
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Link to='/' className='inline-flex items-center gap-2 px-8 py-4 bg-[#FF5722] text-white font-semibold hover:bg-[#E64A19] transition-colors'>
              <Home className='w-4 h-4' />
              Back to Home
            </Link>
            <Link to='/rfq' className='btn-outline inline-flex'>
              Request a Quote <ArrowRight className='w-4 h-4' />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </>
);

export default NotFound;
