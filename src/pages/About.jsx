import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Target, Eye, Heart } from 'lucide-react';
import SEO from '@/components/SEO';

const values = [
  { icon: Target, title: 'Precision', desc: 'Every wire, every crimp, every connection is verified to specification. We do not ship what we would not use in our own mission-critical application.' },
  { icon: Eye, title: 'Transparency', desc: 'Full documentation, traceability, and open communication at every stage. You always know where your order stands.' },
  { icon: Heart, title: 'Partnership', desc: 'We treat your engineering challenges as our own. Your dedicated engineer stays with your project from RFQ to delivery.' },
];

const milestones = [
  { year: '2008', event: 'Founded in Ahmedabad as a wire harness job-work unit serving local OEMs.' },
  { year: '2012', event: 'Achieved IPC/WHMA-A-620 CIS (Certified IPC Specialist) programme compliance.' },
  { year: '2016', event: 'Expanded to robotic drag-chain and high-flex cable assembly for automation sector.' },
  { year: '2019', event: 'Qualified for JSS-51034 space-level and defence-grade projects with DRDO vendors.' },
  { year: '2022', event: 'Opened 12,000 sq. ft. ESD-controlled manufacturing facility in GIDC.' },
  { year: '2024', event: 'Serving 50+ clients across defence, space, medical, and industrial automation.' },
];

const About = () => (
  <>
    <SEO
      title='About Us'
      description='Learn about Primebrio Industries — 15+ years of precision wire harness and cable assembly manufacturing in Ahmedabad. Our story, values, and certifications.'
      path='/about'
    />

    {/* Page hero */}
    <section className='page-hero'>
      <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className='text-[#FF5722] font-semibold text-sm tracking-widest uppercase mb-3'>Our Story</p>
          <h1 className='font-heading text-5xl md:text-6xl font-bold text-white mb-5'>About Primebrio</h1>
          <p className='text-xl text-gray-300 max-w-2xl'>
            15+ years building India's most reliable interconnect solutions for defence, space, and industrial automation.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Who we are */}
    <section className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-16 items-center'>
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className='section-heading'>Who We Are</h2>
            <p className='text-gray-600 leading-relaxed mb-5'>
              Primebrio Industries Pvt Ltd is a precision interconnect manufacturer based in Ahmedabad, Gujarat.
              Since 2008 we have been supplying custom wire harnesses, cable assemblies, and electromechanical
              box-builds to defence contractors, ISRO vendors, automation integrators, and medical device makers
              across India.
            </p>
            <p className='text-gray-600 leading-relaxed mb-5'>
              Our 12,000 sq. ft. ESD-controlled facility houses crimping, soldering, overmolding,
              and full electrical test equipment. Every assembly leaves our floor with IPC/WHMA-A-620
              documentation and a first-article inspection report.
            </p>
            <p className='text-gray-600 leading-relaxed'>
              We are not a commodity supplier. We are an engineering partner — one that reads your drawings,
              asks the right questions, and delivers assemblies that perform first time in the field.
            </p>
          </motion.div>
          <motion.div
            className='bg-[#003366] p-10 space-y-6'
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className='font-heading text-5xl font-bold text-[#FF5722]'>15+</div>
              <div className='text-gray-300 mt-1'>Years in business</div>
            </div>
            <div className='border-t border-white/10 pt-6'>
              <div className='font-heading text-5xl font-bold text-[#FF5722]'>500+</div>
              <div className='text-gray-300 mt-1'>Projects delivered</div>
            </div>
            <div className='border-t border-white/10 pt-6'>
              <div className='flex items-center gap-2 text-gray-300 text-sm'>
                <MapPin className='w-4 h-4 text-[#FF5722]' />
                GIDC Industrial Estate, Ahmedabad 382445
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className='py-24 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div className='text-center mb-16' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className='section-heading'>Our Values</h2>
        </motion.div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              className='bg-white p-8 border-l-4 border-[#FF5722]'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <v.icon className='w-10 h-10 text-[#FF5722] mb-5' />
              <h3 className='font-heading text-xl font-bold text-[#003366] mb-3'>{v.title}</h3>
              <p className='text-gray-600 text-sm leading-relaxed'>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className='py-24 bg-white'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div className='text-center mb-16' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className='section-heading'>Our Journey</h2>
        </motion.div>
        <div className='relative border-l-2 border-gray-200 pl-8 space-y-10'>
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className='absolute -left-3 w-6 h-6 bg-[#FF5722] rounded-full' style={{ top: `${i * 100 + 4}px` }} />
              <span className='font-heading text-[#FF5722] font-bold text-xl'>{m.year}</span>
              <p className='text-gray-600 mt-1 leading-relaxed'>{m.event}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className='py-16 bg-[#003366]'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <h2 className='font-heading text-3xl font-bold text-white mb-4'>Ready to work together?</h2>
        <p className='text-gray-300 mb-8'>Send us your RFQ and our team will respond within 1 business day.</p>
        <Link to='/rfq' className='btn-primary inline-flex'>
          Request a Quote <ArrowRight className='w-4 h-4' />
        </Link>
      </div>
    </section>
  </>
);

export default About;
