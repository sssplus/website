import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section className='relative bg-[#003366] overflow-hidden'>
      {/* Grid pattern */}
      <div
        className='absolute inset-0 opacity-10'
        style={{
          backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Gradient overlay bottom */}
      <div className='absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#002855] to-transparent' />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 relative z-10'>
        <div className='max-w-4xl'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className='inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 text-sm text-gray-200 mb-8'>
              <Shield className='w-4 h-4 text-[#FF5722]' />
              IPC/WHMA-A-620 Certified Manufacturing
            </div>
            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight'>
              Precision Interconnect Solutions:<br />
              <span className='text-[#FF5722]'>From Prototype to Production</span>
            </h1>
            <p className='text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed'>
              Custom wire harness and cable assembly manufacturing with uncompromising
              quality standards for industrial, defence, and space applications.
            </p>
          </motion.div>

          <motion.div
            className='flex flex-col sm:flex-row gap-4'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a
              href='#inquiry'
              className='inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FF5722] text-white font-semibold hover:bg-[#E64A19] transition-colors group'
            >
              Request Engineering Quote
              <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
            </a>
            <a
              href='#capabilities'
              className='inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold hover:bg-white hover:text-[#003366] transition-colors'
            >
              View Capabilities
            </a>
          </motion.div>

          <motion.div
            className='mt-14 flex flex-wrap gap-6'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {[
              'IPC/WHMA-A-620',
              'RoHS Compliant',
              'JSS-51034 Space-Level',
              'Made in India',
            ].map((badge) => (
              <div key={badge} className='flex items-center gap-2 text-gray-300 text-sm'>
                <Award className='w-4 h-4 text-[#FF5722] flex-shrink-0' />
                {badge}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
