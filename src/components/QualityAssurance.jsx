import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, FileCheck } from 'lucide-react';

const standards = [
  {
    icon: CheckCircle2,
    title: 'Built to IPC/WHMA-A-620 Standards',
    description:
      'All assemblies manufactured in strict compliance with IPC/WHMA-A-620 workmanship standards for cable and wire harness assemblies.',
  },
  {
    icon: Shield,
    title: 'RoHS Compliant Material Sourcing',
    description:
      'Environmentally responsible manufacturing with RoHS-compliant materials. Full traceability and documentation for all components.',
  },
  {
    icon: FileCheck,
    title: 'Designed for JSS-51034 Applications',
    description:
      'Engineering expertise in high-reliability applications meeting JSS-51034 space-level requirements and military-grade specifications.',
  },
];

const QualityAssurance = () => {
  return (
    <section id='quality' className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          className='text-center mb-16'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className='text-3xl md:text-4xl font-bold text-[#003366] mb-4'>
            Quality Assurance
          </h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Uncompromising quality standards backed by rigorous testing and certification
          </p>
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-16'>
          {standards.map((s, i) => (
            <motion.div
              key={s.title}
              className='border-l-4 border-[#FF5722] bg-gray-50 p-8'
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className='flex items-start gap-4'>
                <div className='flex-shrink-0'>
                  <s.icon className='w-10 h-10 text-[#FF5722]' />
                </div>
                <div>
                  <h3 className='text-lg font-bold text-[#003366] mb-3'>{s.title}</h3>
                  <p className='text-gray-600 leading-relaxed'>{s.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process strip */}
        <motion.div
          className='bg-[#003366] p-8 md:p-12'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className='text-center mb-8'>
            <h3 className='text-xl font-bold text-white'>Our Quality Process</h3>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6 text-center'>
            {[
              { step: '01', label: 'Design Review' },
              { step: '02', label: 'Incoming Inspection' },
              { step: '03', label: 'In-Process Testing' },
              { step: '04', label: 'Final Certification' },
            ].map(({ step, label }) => (
              <div key={step} className='flex flex-col items-center'>
                <div className='w-12 h-12 border-2 border-[#FF5722] flex items-center justify-center text-[#FF5722] font-bold text-lg mb-3'>
                  {step}
                </div>
                <span className='text-gray-300 text-sm'>{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QualityAssurance;
