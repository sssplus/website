import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Rocket, Zap, Activity, Factory, Train } from 'lucide-react';
import SEO from '@/components/SEO';

const industries = [
  {
    icon: Shield,
    title: 'Defence & Military',
    badge: 'JSS-51034',
    desc: 'Wire harnesses and cable assemblies meeting JSS-51034 and DEF-STAN specifications for armoured vehicles, communication systems, radar, and avionics. ESD-controlled manufacturing and full CoC documentation supplied.',
    useCases: ['Armoured vehicle wiring', 'Radar & communication systems', 'Night-vision and optics', 'Ammunition handling equipment'],
  },
  {
    icon: Rocket,
    title: 'Space & ISRO Supply Chain',
    badge: 'Space-Level',
    desc: 'High-reliability harnesses for satellite sub-systems, launch vehicle wiring, and ground support equipment. Manufactured to JSS-51034 / MIL-SPEC criteria with full lot traceability and outgassing-tested materials.',
    useCases: ['Satellite harness assemblies', 'Launch vehicle wiring', 'Ground support equipment', 'Telemetry & data systems'],
  },
  {
    icon: Factory,
    title: 'Industrial Automation',
    badge: 'High-Volume',
    desc: 'Drag-chain assemblies, servo cable sets, and control panel wiring for robotic workcells, CNC machinery, and automated production lines. Designed for continuous flex duty with high-cycle cable and strain relief.',
    useCases: ['Robot & cobot wiring', 'CNC machine cable sets', 'Servo drive assemblies', 'Control panel box-builds'],
  },
  {
    icon: Activity,
    title: 'Medical Devices',
    badge: 'Clean Room',
    desc: 'Low-voltage diagnostic and therapeutic device wiring. Biocompatible jacketing options, cleanroom assembly environment, and IPC-A-610 workmanship for Class II and III medical devices.',
    useCases: ['Diagnostic imaging wiring', 'Patient monitoring leads', 'Therapeutic device assemblies', 'Lab instrument interconnects'],
  },
  {
    icon: Zap,
    title: 'Power & Energy',
    badge: 'High-Voltage',
    desc: 'Heavy-gauge harnesses and control wiring for switchgear, solar inverters, UPS systems, and power conversion equipment. Rated up to 600 V, heat-shrink insulation, and IEC 60364 compliant.',
    useCases: ['Solar inverter wiring', 'UPS & battery assemblies', 'Switchgear interconnects', 'EV charging infrastructure'],
  },
  {
    icon: Train,
    title: 'Railways & EV',
    badge: 'EN 45545',
    desc: 'Fire-retardant wiring assemblies for rolling stock, metro systems, and electric vehicle platforms. Halogen-free jacketing, EN 45545 fire rating, and vibration-tested assemblies.',
    useCases: ['Metro coach wiring', 'EV battery management', 'Traction control cables', 'On-board charger harnesses'],
  },
];

const Industries = () => (
  <>
    <SEO
      title='Industries We Serve'
      description='Wire harness manufacturing for defence, space (ISRO), industrial automation, medical, power, and railways. Primebrio Industries, Ahmedabad.'
      path='/industries'
    />

    <section className='page-hero'>
      <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className='text-[#FF5722] font-semibold text-sm tracking-widest uppercase mb-3'>Sectors</p>
          <h1 className='font-heading text-5xl md:text-6xl font-bold text-white mb-5'>Industries We Serve</h1>
          <p className='text-xl text-gray-300 max-w-2xl'>
            From ISRO satellite harnesses to EV battery wiring — one quality standard across every sector.
          </p>
        </motion.div>
      </div>
    </section>

    <section className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              className='border-2 border-gray-100 p-8 hover:border-[#FF5722] hover:shadow-lg transition-all group'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className='flex items-start gap-5 mb-6'>
                <div className='w-14 h-14 bg-[#003366] group-hover:bg-[#FF5722] flex items-center justify-center flex-shrink-0 transition-colors'>
                  <ind.icon className='w-7 h-7 text-white' />
                </div>
                <div>
                  <span className='inline-block bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 mb-2 uppercase tracking-widest'>
                    {ind.badge}
                  </span>
                  <h3 className='font-heading text-2xl font-bold text-[#003366]'>{ind.title}</h3>
                </div>
              </div>
              <p className='text-gray-600 text-sm leading-relaxed mb-6'>{ind.desc}</p>
              <div className='grid grid-cols-2 gap-2'>
                {ind.useCases.map((u) => (
                  <div key={u} className='flex items-center gap-2 text-xs text-gray-500'>
                    <span className='w-1.5 h-1.5 bg-[#FF5722] rounded-full flex-shrink-0' />
                    {u}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className='py-16 bg-[#FF5722]'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <h2 className='font-heading text-3xl font-bold text-white mb-4'>Your Industry Not Listed?</h2>
        <p className='text-white/90 mb-8'>
          We serve any application that demands precision and reliability. Contact us to discuss your specific requirements.
        </p>
        <Link to='/rfq' className='inline-flex items-center gap-2 px-8 py-4 bg-white text-[#FF5722] font-bold hover:bg-gray-100 transition-colors'>
          Request a Quote <ArrowRight className='w-4 h-4' />
        </Link>
      </div>
    </section>
  </>
);

export default Industries;
