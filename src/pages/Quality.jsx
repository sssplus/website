import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, FileCheck, ArrowRight, Microscope, ClipboardCheck } from 'lucide-react';
import SEO from '@/components/SEO';

const standards = [
  {
    icon: CheckCircle2,
    title: 'IPC/WHMA-A-620',
    badge: 'Workmanship',
    desc: 'The global standard for cable and wire harness assemblies. We manufacture to Class II (General) and Class III (High Reliability) per customer requirement. All production personnel hold CIS certification.',
  },
  {
    icon: Shield,
    title: 'RoHS Compliance',
    badge: 'Materials',
    desc: 'All materials are sourced from RoHS-compliant suppliers. Full documentation and Declaration of Conformity supplied with every order. REACH compliance available on request.',
  },
  {
    icon: FileCheck,
    title: 'JSS-51034',
    badge: 'Defence & Space',
    desc: 'Indian military and space-level interconnect specification. We supply JSS-51034-qualified assemblies to DRDO vendors, ISRO supply chain, and defence PSUs across India.',
  },
];

const tests = [
  { title: 'Continuity & Hi-Pot', desc: '100% electrical test on every harness. Hi-Pot tested per customer specification up to 2.5 kV AC.' },
  { title: 'Crimp Force Monitoring', desc: 'Servo-crimping machines with real-time force monitoring. SPC data retained for full traceability.' },
  { title: 'Pull-Force Testing', desc: 'Destructive pull tests on first article and periodic production samples per IPC/WHMA-A-620.' },
  { title: 'Visual & Dimensional', desc: 'IPC Class III trained inspectors. Full dimensional verification on first articles.' },
  { title: 'Thermal Cycling', desc: 'Available for defence and space harnesses requiring qualification testing.' },
  { title: 'Documentation Pack', desc: 'First Article Inspection Report, Certificate of Conformance, and full BOM traceability.' },
];

const process = [
  { step: '01', label: 'Design Review' },
  { step: '02', label: 'Incoming Inspection' },
  { step: '03', label: 'In-Process Checks' },
  { step: '04', label: 'Electrical Test' },
  { step: '05', label: 'Visual Inspection' },
  { step: '06', label: 'Final Certification' },
];

const Quality = () => (
  <>
    <SEO
      title='Quality Assurance'
      description='IPC/WHMA-A-620, RoHS, and JSS-51034 certified wire harness manufacturing. 100% electrical test, crimp force monitoring, and full documentation. Primebrio Industries.'
      path='/quality'
    />

    <section className='page-hero'>
      <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className='text-[#FF5722] font-semibold text-sm tracking-widest uppercase mb-3'>Our Commitment</p>
          <h1 className='font-heading text-5xl md:text-6xl font-bold text-white mb-5'>Quality Assurance</h1>
          <p className='text-xl text-gray-300 max-w-2xl'>
            Uncompromising workmanship standards. 100% test coverage. Full documentation on every shipment.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Standards */}
    <section className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div className='text-center mb-16' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className='section-heading'>Certifications & Standards</h2>
          <p className='section-sub'>We manufacture to the standards your application demands.</p>
        </motion.div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {standards.map((s, i) => (
            <motion.div key={s.title} className='bg-gray-50 border-l-4 border-[#FF5722] p-8' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <span className='inline-block bg-[#FF5722] text-white text-xs font-bold px-2 py-1 mb-4 uppercase tracking-widest'>
                {s.badge}
              </span>
              <div className='flex items-start gap-4'>
                <s.icon className='w-10 h-10 text-[#FF5722] flex-shrink-0' />
                <div>
                  <h3 className='font-heading text-xl font-bold text-[#003366] mb-3'>{s.title}</h3>
                  <p className='text-gray-600 text-sm leading-relaxed'>{s.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testing */}
    <section className='py-24 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div className='text-center mb-16' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className='section-heading'>Testing & Inspection</h2>
          <p className='section-sub'>Every assembly is tested. No exceptions.</p>
        </motion.div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {tests.map((t, i) => (
            <motion.div key={t.title} className='bg-white p-6 border border-gray-100' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
              <CheckCircle2 className='w-6 h-6 text-[#FF5722] mb-4' />
              <h3 className='font-heading text-lg font-bold text-[#003366] mb-2'>{t.title}</h3>
              <p className='text-gray-600 text-sm leading-relaxed'>{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Process strip */}
    <section className='py-24 bg-[#003366]'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div className='text-center mb-12' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className='font-heading text-3xl font-bold text-white mb-3'>Our Quality Process</h2>
          <p className='text-gray-300'>Six gates every assembly must pass before it ships.</p>
        </motion.div>
        <div className='grid grid-cols-2 md:grid-cols-6 gap-4 text-center'>
          {process.map((p, i) => (
            <motion.div key={p.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
              <div className='w-12 h-12 border-2 border-[#FF5722] flex items-center justify-center text-[#FF5722] font-heading font-bold text-lg mb-3 mx-auto'>
                {p.step}
              </div>
              <span className='text-gray-300 text-xs font-medium'>{p.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className='py-16 bg-white'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <h2 className='section-heading'>Need IPC Class III or JSS-51034?</h2>
        <p className='text-gray-600 mb-8 max-w-lg mx-auto'>
          Tell us your standard requirement in the RFQ and we will confirm compliance in our quotation.
        </p>
        <Link to='/rfq' className='btn-primary inline-flex'>
          Start Your RFQ <ArrowRight className='w-4 h-4' />
        </Link>
      </div>
    </section>
  </>
);

export default Quality;
