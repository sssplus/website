import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award, Cable, Cog, Cpu, CheckCircle, Zap, Clock, Users } from 'lucide-react';
import SEO from '@/components/SEO';

const stats = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '99.8%', label: 'On-Time Delivery' },
  { value: '15+', label: 'Years Experience' },
  { value: '50+', label: 'Industry Clients' },
];

const services = [
  {
    icon: Cable,
    title: 'Custom Wire Harnessing',
    desc: 'Multi-branch assemblies, overmolding, and shielding to your exact specifications.',
    to: '/capabilities',
  },
  {
    icon: Cog,
    title: 'Robotic Drag Chain Assembly',
    desc: 'High-flex cables for continuous-motion robotics, CNC, and automation.',
    to: '/capabilities',
  },
  {
    icon: Cpu,
    title: 'Electromechanical Integration',
    desc: 'Turnkey box-build combining electrical, mechanical, and sensor systems.',
    to: '/capabilities',
  },
];

const reasons = [
  { icon: Shield, title: 'IPC/WHMA-A-620 Certified', desc: 'Every assembly meets the global benchmark for workmanship quality.' },
  { icon: Zap, title: 'Rapid Prototyping', desc: 'First articles within 5–7 days. Scaled production in 2–3 weeks.' },
  { icon: Clock, title: '99.8% On-Time Delivery', desc: 'Reliable scheduling backed by in-house inventory management.' },
  { icon: Users, title: 'Dedicated Engineering Support', desc: 'Your assigned engineer reviews every DFM and RFQ personally.' },
];

const industries = [
  'Defence & Military',
  'Space & ISRO',
  'Industrial Automation',
  'Medical Devices',
  'Power & Energy',
  'Railways & EV',
];

const Home = () => (
  <>
    <SEO
      title='Wire Harness & Cable Assembly Manufacturer'
      description='Primebrio Industries — precision wire harness and cable assembly manufacturer in Ahmedabad. IPC/WHMA-A-620, RoHS, JSS-51034. Request a quote today.'
      path='/'
    />

    {/* Hero */}
    <section className='relative bg-[#003366] overflow-hidden'>
      <div
        className='absolute inset-0 opacity-10'
        style={{
          backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#002855] to-transparent' />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 relative z-10'>
        <motion.div
          className='max-w-4xl'
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className='inline-flex items-center gap-2 glass-card px-4 py-2 text-sm text-gray-200 mb-8'>
            <Shield className='w-4 h-4 text-[#FF5722]' />
            IPC/WHMA-A-620 Certified · JSS-51034 Space-Level · Made in India
          </div>
          <h1 className='font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight'>
            India's Trusted Partner for<br />
            <span className='text-[#FF5722]'>Mission-Critical</span> Interconnects
          </h1>
          <p className='text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed'>
            Custom wire harness and cable assembly manufacturing for defence, space,
            and industrial applications — from prototype to full production.
          </p>
          <div className='flex flex-col sm:flex-row gap-4'>
            <Link to='/rfq' className='btn-primary'>
              Request Engineering Quote
              <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
            </Link>
            <Link to='/capabilities' className='btn-outline'>
              View Capabilities
            </Link>
          </div>

          <div className='mt-14 flex flex-wrap gap-6'>
            {['IPC/WHMA-A-620', 'RoHS Compliant', 'JSS-51034', 'Made in India'].map((b) => (
              <div key={b} className='flex items-center gap-2 text-gray-300 text-sm'>
                <Award className='w-4 h-4 text-[#FF5722] flex-shrink-0' />
                {b}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>

    {/* Stats bar */}
    <section className='bg-[#002855] py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className='text-center'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className='font-heading text-4xl font-bold text-[#FF5722] mb-1'>{s.value}</div>
              <div className='text-gray-300 text-sm'>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Services */}
    <section className='py-24 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          className='text-center mb-16'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className='section-heading'>Our Capabilities</h2>
          <p className='section-sub'>
            End-to-end manufacturing services for mission-critical interconnect solutions
          </p>
        </motion.div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className='bg-white border-2 border-gray-200 p-8 hover:border-[#FF5722] hover:shadow-lg transition-all group'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className='w-16 h-16 bg-[#003366] group-hover:bg-[#FF5722] flex items-center justify-center mb-6 transition-colors'>
                <s.icon className='w-8 h-8 text-white' />
              </div>
              <h3 className='font-heading text-xl font-bold text-[#003366] mb-3'>{s.title}</h3>
              <p className='text-gray-600 leading-relaxed mb-5'>{s.desc}</p>
              <Link to={s.to} className='text-[#FF5722] text-sm font-semibold hover:underline flex items-center gap-1'>
                Learn more <ArrowRight className='w-3.5 h-3.5' />
              </Link>
            </motion.div>
          ))}
        </div>
        <div className='text-center mt-10'>
          <Link to='/capabilities' className='btn-primary inline-flex'>
            View All Capabilities <ArrowRight className='w-4 h-4' />
          </Link>
        </div>
      </div>
    </section>

    {/* Why Primebrio */}
    <section className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          className='text-center mb-16'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className='section-heading'>Why Primebrio?</h2>
          <p className='section-sub'>
            We go beyond manufacturing — we are your engineering partner from concept to delivery
          </p>
        </motion.div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              className='flex items-start gap-5 p-6 bg-gray-50 border border-gray-100'
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className='w-12 h-12 bg-[#003366] flex items-center justify-center flex-shrink-0'>
                <r.icon className='w-6 h-6 text-white' />
              </div>
              <div>
                <h3 className='font-heading text-lg font-bold text-[#003366] mb-2'>{r.title}</h3>
                <p className='text-gray-600 text-sm leading-relaxed'>{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Industries */}
    <section className='py-24 bg-[#003366]'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          className='text-center mb-12'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className='font-heading text-3xl md:text-4xl font-bold text-white mb-4'>
            Industries We Serve
          </h2>
          <p className='text-lg text-gray-300 max-w-2xl mx-auto'>
            From ISRO-grade space assemblies to high-volume industrial automation
          </p>
        </motion.div>
        <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
          {industries.map((ind, i) => (
            <motion.div
              key={ind}
              className='glass-card px-6 py-4 flex items-center gap-3'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <CheckCircle className='w-5 h-5 text-[#FF5722] flex-shrink-0' />
              <span className='text-gray-200 text-sm font-medium'>{ind}</span>
            </motion.div>
          ))}
        </div>
        <div className='text-center mt-10'>
          <Link to='/industries' className='btn-outline inline-flex'>
            Explore Industries <ArrowRight className='w-4 h-4' />
          </Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className='py-20 bg-[#FF5722]'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className='font-heading text-4xl md:text-5xl font-bold text-white mb-4'>
            Ready to Start Your Project?
          </h2>
          <p className='text-white/90 text-lg mb-8 max-w-xl mx-auto'>
            Send us your drawings or specifications and receive a detailed RFQ response within 1 business day.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Link
              to='/rfq'
              className='inline-flex items-center gap-2 px-8 py-4 bg-white text-[#FF5722] font-bold hover:bg-gray-100 transition-colors'
            >
              Request Engineering Quote <ArrowRight className='w-4 h-4' />
            </Link>
            <Link
              to='/contact'
              className='inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white font-bold hover:bg-white/10 transition-colors'
            >
              Talk to Our Team
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </>
);

export default Home;
