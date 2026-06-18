import React from 'react';
import { motion } from 'framer-motion';
import { Cable, Cog, Cpu } from 'lucide-react';

const capabilities = [
  {
    icon: Cable,
    title: 'Custom Wire Harnessing',
    description:
      'Precision-engineered wire harnesses tailored to your exact specifications. From simple point-to-point connections to complex multi-branch assemblies with overmolding and shielding options.',
    highlights: ['Multi-branch assemblies', 'Overmolding & shielding', 'Low to high volumes'],
  },
  {
    icon: Cog,
    title: 'Robotic Drag Chain Assembly',
    description:
      'High-flex cable assemblies designed for continuous motion applications. Engineered for durability in automated systems, robotics, and CNC machinery with strain relief optimization.',
    highlights: ['High-flex rated', 'CNC & robotics', 'Strain relief optimized'],
  },
  {
    icon: Cpu,
    title: 'Electromechanical Integration',
    description:
      'Complete box build and system integration services. We combine electrical assemblies with mechanical components, sensors, and control systems for turnkey solutions.',
    highlights: ['Box build services', 'Sensor integration', 'Turnkey solutions'],
  },
];

const Capabilities = () => {
  return (
    <section id='capabilities' className='py-24 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          className='text-center mb-16'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className='text-3xl md:text-4xl font-bold text-[#003366] mb-4'>
            Our Capabilities
          </h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            End-to-end manufacturing services for mission-critical interconnect solutions
          </p>
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              className='bg-white border-2 border-gray-200 p-8 hover:border-[#FF5722] hover:shadow-lg transition-all group'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className='w-16 h-16 bg-[#003366] group-hover:bg-[#FF5722] flex items-center justify-center mb-6 transition-colors'>
                <cap.icon className='w-8 h-8 text-white' />
              </div>
              <h3 className='text-xl font-bold text-[#003366] mb-4'>{cap.title}</h3>
              <p className='text-gray-600 leading-relaxed mb-6'>{cap.description}</p>
              <ul className='space-y-2'>
                {cap.highlights.map((h) => (
                  <li key={h} className='flex items-center gap-2 text-sm text-gray-500'>
                    <span className='w-1.5 h-1.5 bg-[#FF5722] rounded-full flex-shrink-0' />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
