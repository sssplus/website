import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import SEO from '@/components/SEO';

const solutions = [
  {
    title: 'Wire Harness Solutions',
    sub: 'Every configuration, any complexity',
    items: [
      { name: 'Single-conductor assemblies', desc: 'Simple point-to-point wire assemblies with custom lengths and connector types.' },
      { name: 'Multi-branch harnesses', desc: 'Complex branched harnesses with 5–200+ circuits, consolidated under a single part number.' },
      { name: 'Shielded harnesses', desc: 'EMI/RFI shielded assemblies using braid, foil, or spiral wrap with grounded drain wires.' },
      { name: 'Overmolded assemblies', desc: 'TPE or polyurethane overmolding for sealed, rugged connectors in IP67+ environments.' },
      { name: 'Flat ribbon cable assemblies', desc: 'IDC ribbon cable assemblies for internal equipment wiring and data buses.' },
    ],
  },
  {
    title: 'Cable Assembly Solutions',
    sub: 'Precision-terminated, 100% tested',
    items: [
      { name: 'Power cable assemblies', desc: 'Heavy-gauge, rated up to 600 V / 100 A with lug, pin, or custom terminations.' },
      { name: 'High-flex continuous-motion cables', desc: 'C-track and drag-chain assemblies for robotic and CNC motion systems.' },
      { name: 'RF/coaxial cable assemblies', desc: 'SMA, BNC, N-type, and custom RF connectors. Impedance matched to 50 Ω or 75 Ω.' },
      { name: 'Fibre-optic patch cords', desc: 'SC, LC, FC terminations with splice and polish to customer specification.' },
      { name: 'Custom multi-pin assemblies', desc: 'MIL-SPEC, Deutsch, Amphenol, and industrial circular connector assemblies.' },
    ],
  },
  {
    title: 'Engineering Services',
    sub: 'Design-for-manufacture support',
    items: [
      { name: 'DFM review', desc: 'We review your drawing for manufacturability before quoting — no surprises at first article.' },
      { name: 'Connector and wire selection', desc: 'Application-specific recommendations on wire gauge, insulation, and connector family.' },
      { name: 'Prototype rapid turn', desc: 'First articles in 5–7 working days. Revision iterations supported.' },
      { name: 'Value engineering', desc: 'Alternative component suggestions to reduce cost without compromising specification.' },
      { name: 'Supply chain management', desc: 'We source connectors, contacts, and tooling from authorised distributors.' },
    ],
  },
];

const Solutions = () => (
  <>
    <SEO
      title='Solutions'
      description='Wire harness, cable assembly, and engineering solutions from Primebrio Industries. Custom configurations from prototype to production.'
      path='/solutions'
    />

    <section className='page-hero'>
      <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className='text-[#FF5722] font-semibold text-sm tracking-widest uppercase mb-3'>Products & Services</p>
          <h1 className='font-heading text-5xl md:text-6xl font-bold text-white mb-5'>Our Solutions</h1>
          <p className='text-xl text-gray-300 max-w-2xl'>
            From a single prototype cable to a 10,000-piece production run — we have a solution for every stage of your project.
          </p>
        </motion.div>
      </div>
    </section>

    {solutions.map((sol, i) => (
      <section key={sol.title} className={`py-24 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div className='mb-12' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className='section-heading'>{sol.title}</h2>
            <p className='text-gray-500 text-lg'>{sol.sub}</p>
          </motion.div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {sol.items.map((item, j) => (
              <motion.div key={item.name} className='bg-white border border-gray-100 p-6 hover:border-[#FF5722] transition-colors' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: j * 0.08 }}>
                <CheckCircle className='w-5 h-5 text-[#FF5722] mb-4' />
                <h3 className='font-heading text-lg font-bold text-[#003366] mb-2'>{item.name}</h3>
                <p className='text-gray-600 text-sm leading-relaxed'>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    ))}

    <section className='py-16 bg-[#003366]'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <h2 className='font-heading text-3xl font-bold text-white mb-4'>Can't find what you need?</h2>
        <p className='text-gray-300 mb-8'>
          Describe your requirement and our engineers will tell you if we can build it — and at what cost.
        </p>
        <Link to='/rfq' className='btn-primary inline-flex'>
          Discuss Your Requirement <ArrowRight className='w-4 h-4' />
        </Link>
      </div>
    </section>
  </>
);

export default Solutions;
