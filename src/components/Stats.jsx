import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '99.8%', label: 'On-Time Delivery' },
  { value: '15+', label: 'Years Experience' },
  { value: '50+', label: 'Industry Clients' },
];

const Stats = () => {
  return (
    <section className='bg-[#002855] py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className='text-center'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className='text-3xl md:text-4xl font-bold text-[#FF5722] mb-1'>
                {stat.value}
              </div>
              <div className='text-gray-300 text-sm'>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
