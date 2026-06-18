import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cable, Cog, Cpu, ArrowRight, CheckCircle } from 'lucide-react';
import SEO from '@/components/SEO';

const capabilities = [
  {
    icon: Cable,
    title: 'Custom Wire Harnessing',
    intro: 'From simple two-wire assemblies to complex multi-branch harnesses with 200+ circuits.',
    details: [
      'IPC/WHMA-A-620 Class II & III workmanship',
      'Multi-branch and breakout assemblies',
      'Overmolding in TPE, PVC, and polyurethane',
      'EMI shielding with braid, foil, or spiral wrap',
      'Strain relief and grommet fitment',
      'Custom connector termination (Deutsch, Amphenol, Molex, TE)',
      'Prototype to production volumes',
    ],
    specs: [
      { label: 'Wire range', value: '28 AWG – 4 AWG' },
      { label: 'Voltage rating', value: 'Up to 600 V' },
      { label: 'Temp rating', value: '-55 °C to +200 °C' },
      { label: 'Min. lead time', value: '5–7 days (FA)' },
    ],
  },
  {
    icon: Cog,
    title: 'Robotic Drag Chain Assembly',
    intro: 'High-flex cable assemblies engineered for tens of millions of flex cycles in harsh environments.',
    details: [
      'UL/CE-certified high-flex cable selection',
      'Torsion, C-track, and dynamic application design',
      'DIN rail and panel-mount connector options',
      'Strain relief with custom bend-radius clamps',
      'Chlorinated/oil-resistant jacketing available',
      'CNC router, robotic arm, and SCARA configurations',
      '100% pull-force and continuity tested',
    ],
    specs: [
      { label: 'Flex cycles', value: '10M+ (TÜV rated cable)' },
      { label: 'Bend radius', value: '5× OD minimum' },
      { label: 'Operating temp', value: '-40 °C to +80 °C' },
      { label: 'IP protection', value: 'Up to IP67 (connectors)' },
    ],
  },
  {
    icon: Cpu,
    title: 'Electromechanical Integration',
    intro: 'Complete box-build and sub-assembly services combining wiring, hardware, and electronics.',
    details: [
      'Sheet-metal, DIN-rail, and enclosure assembly',
      'PCB and panel wiring with IPC-A-610 workmanship',
      'Sensor, actuator, and relay integration',
      'Power supply, PLC, and HMI mounting',
      'Cable management and labelling per IEC 61439',
      'Functional testing with customer-defined test protocols',
      'Full BOM traceability and documentation package',
    ],
    specs: [
      { label: 'Enclosure sizes', value: 'IP54 – IP67' },
      { label: 'Power range', value: '24 VDC – 415 VAC' },
      { label: 'Standards', value: 'IEC 61439, IS 8623' },
      { label: 'Delivery', value: '2–4 weeks typical' },
    ],
  },
];

const process = [
  { step: '01', title: 'RFQ & DFM Review', desc: 'We review your drawings, flag DFM issues, and send a detailed quotation.' },
  { step: '02', title: 'Engineering Sign-Off', desc: 'Crimp force data, IPC class, and first-article inspection plan agreed.' },
  { step: '03', title: 'First Article', desc: '100% inspected FAI report with dimensional, electrical, and visual results.' },
  { step: '04', title: 'Production & Test', desc: 'Batch production with in-process checks and final electrical test.' },
  { step: '05', title: 'Documentation & Delivery', desc: 'Full traceability pack, CoC, and on-time despatch.' },
];

const Capabilities = () => (
  <>
    <SEO
      title='Manufacturing Capabilities'
      description='Custom wire harnessing, robotic drag chain assemblies, and electromechanical integration. IPC/WHMA-A-620 certified manufacturing by Primebrio Industries, Ahmedabad.'
      path='/capabilities'
    />

    <section className='page-hero'>
      <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className='text-[#FF5722] font-semibold text-sm tracking-widest uppercase mb-3'>What We Build</p>
          <h1 className='font-heading text-5xl md:text-6xl font-bold text-white mb-5'>Manufacturing Capabilities</h1>
          <p className='text-xl text-gray-300 max-w-2xl'>
            Three core service lines. One quality standard. IPC/WHMA-A-620 on every assembly.
          </p>
        </motion.div>
      </div>
    </section>

    {capabilities.map((cap, i) => (
      <section key={cap.title} className={`py-24 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-start ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <motion.div initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className='w-16 h-16 bg-[#003366] flex items-center justify-center mb-6'>
                <cap.icon className='w-8 h-8 text-white' />
              </div>
              <h2 className='section-heading'>{cap.title}</h2>
              <p className='text-gray-600 leading-relaxed mb-8'>{cap.intro}</p>
              <ul className='space-y-3'>
                {cap.details.map((d) => (
                  <li key={d} className='flex items-start gap-3 text-gray-700 text-sm'>
                    <CheckCircle className='w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5' />
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className='bg-[#003366] p-8'>
                <h4 className='font-heading text-white font-bold text-lg mb-6 tracking-wide uppercase'>Technical Specs</h4>
                <div className='space-y-4'>
                  {cap.specs.map((s) => (
                    <div key={s.label} className='flex justify-between items-center border-b border-white/10 pb-4'>
                      <span className='text-gray-400 text-sm'>{s.label}</span>
                      <span className='text-white font-semibold text-sm'>{s.value}</span>
                    </div>
                  ))}
                </div>
                <Link to='/rfq' className='mt-8 flex items-center gap-2 text-[#FF5722] font-semibold text-sm hover:underline'>
                  Request a Quote for This Service <ArrowRight className='w-4 h-4' />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    ))}

    {/* Process */}
    <section className='py-24 bg-[#003366]'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div className='text-center mb-16' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className='font-heading text-3xl md:text-4xl font-bold text-white mb-4'>Our Manufacturing Process</h2>
          <p className='text-gray-300 max-w-xl mx-auto'>Every project follows the same rigorous five-step process.</p>
        </motion.div>
        <div className='grid grid-cols-1 md:grid-cols-5 gap-6'>
          {process.map((p, i) => (
            <motion.div key={p.step} className='text-center' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}>
              <div className='w-12 h-12 border-2 border-[#FF5722] flex items-center justify-center text-[#FF5722] font-heading font-bold text-lg mb-4 mx-auto'>
                {p.step}
              </div>
              <h4 className='font-heading text-white font-bold mb-2 text-sm uppercase tracking-wide'>{p.title}</h4>
              <p className='text-gray-400 text-xs leading-relaxed'>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Capabilities;
