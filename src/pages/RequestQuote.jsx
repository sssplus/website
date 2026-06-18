import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Clock, CheckCircle, Upload } from 'lucide-react';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const tips = [
  'Application and environment (indoor/outdoor, temp range, IP rating)',
  'Number of circuits and approximate harness layout',
  'Connector families preferred (Deutsch, Amphenol, Molex, etc.)',
  'IPC/WHMA-A-620 class (Class II General or Class III High Reliability)',
  'Required certifications (RoHS, JSS-51034, UL)',
  'Quantities for prototype, pilot, and production phases',
  'Required delivery date',
];

const RequestQuote = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    companyName: '', contactName: '', email: '', phone: '',
    designation: '', service: '', standard: '', quantity: '',
    projectDetails: '', drawingFile: null,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleFile = (e) => {
    setFormData((p) => ({ ...p, drawingFile: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    toast({
      title: 'RFQ Received',
      description: 'Thank you! Our engineering team will contact you within 1 business day.',
    });
    setFormData({
      companyName: '', contactName: '', email: '', phone: '',
      designation: '', service: '', standard: '', quantity: '',
      projectDetails: '', drawingFile: null,
    });
  };

  return (
    <>
      <SEO
        title='Request Engineering Quote'
        description='Submit your wire harness or cable assembly RFQ to Primebrio Industries. Detailed quotation within 1 business day. IPC/WHMA-A-620 certified manufacturer.'
        path='/rfq'
      />

      <section className='page-hero'>
        <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className='text-[#FF5722] font-semibold text-sm tracking-widest uppercase mb-3'>Get Pricing</p>
            <h1 className='font-heading text-5xl md:text-6xl font-bold text-white mb-5'>Request Engineering Quote</h1>
            <p className='text-xl text-gray-300 max-w-2xl'>
              Submit your specifications and receive a detailed, costed RFQ response within 1 business day.
            </p>
          </motion.div>
        </div>
      </section>

      <section className='py-24 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-12'>

            {/* Sidebar */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className='bg-[#003366] p-8 mb-6'>
                <Clock className='w-8 h-8 text-[#FF5722] mb-4' />
                <h3 className='font-heading text-xl font-bold text-white mb-3'>Response Within 1 Business Day</h3>
                <p className='text-gray-300 text-sm leading-relaxed'>
                  Our engineers review every RFQ personally. You'll receive a detailed quote with unit pricing, lead time, and any DFM notes.
                </p>
              </div>
              <div className='bg-white border border-gray-100 p-8'>
                <h4 className='font-heading text-[#003366] font-bold text-lg mb-5'>What to Include</h4>
                <ul className='space-y-3'>
                  {tips.map((tip) => (
                    <li key={tip} className='flex items-start gap-3 text-sm text-gray-600'>
                      <CheckCircle className='w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5' />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div className='lg:col-span-2' initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className='bg-white border-2 border-gray-200 p-8 md:p-10'>
                <form onSubmit={handleSubmit} className='space-y-6'>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <Field label='Company Name' req>
                      <Input name='companyName' value={formData.companyName} onChange={handleChange} required placeholder='Acme Electronics Ltd.' />
                    </Field>
                    <Field label='Your Name' req>
                      <Input name='contactName' value={formData.contactName} onChange={handleChange} required placeholder='Full name' />
                    </Field>
                  </div>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <Field label='Work Email' req>
                      <Input name='email' type='email' value={formData.email} onChange={handleChange} required placeholder='you@company.com' />
                    </Field>
                    <Field label='Phone / WhatsApp'>
                      <Input name='phone' type='tel' value={formData.phone} onChange={handleChange} placeholder='+91 98765 43210' />
                    </Field>
                  </div>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <Field label='Service Required' req>
                      <select
                        name='service'
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                      >
                        <option value=''>Select service…</option>
                        <option>Custom Wire Harnessing</option>
                        <option>Robotic Drag Chain Assembly</option>
                        <option>Electromechanical Integration</option>
                        <option>Multiple / Not Sure</option>
                      </select>
                    </Field>
                    <Field label='IPC/WHMA-A-620 Class'>
                      <select
                        name='standard'
                        value={formData.standard}
                        onChange={handleChange}
                        className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                      >
                        <option value=''>Select class…</option>
                        <option>Class II – General</option>
                        <option>Class III – High Reliability</option>
                        <option>JSS-51034 (Space/Defence)</option>
                        <option>Not sure / please advise</option>
                      </select>
                    </Field>
                  </div>
                  <Field label='Project Details & Specifications' req>
                    <Textarea
                      name='projectDetails'
                      value={formData.projectDetails}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder='Describe your harness/cable requirements: number of circuits, wire gauge, connectors, quantities (prototype / production), timeline, operating environment, certifications needed…'
                    />
                  </Field>
                  <Field label='Engineering Drawings (PDF, DWG, DXF — max 10 MB)'>
                    <Input name='drawingFile' type='file' onChange={handleFile} accept='.pdf,.dwg,.dxf' />
                  </Field>
                  <div className='pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4'>
                    <Button type='submit' disabled={submitting} className='bg-[#FF5722] hover:bg-[#E64A19] text-white font-semibold px-8 py-6 text-base disabled:opacity-70'>
                      <Send className='w-5 h-5 mr-2' />
                      {submitting ? 'Submitting…' : 'Submit RFQ'}
                    </Button>
                    <p className='text-sm text-gray-500'>Response within 1 business day</p>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

const Field = ({ label, req, children }) => (
  <div className='space-y-2'>
    <Label className='text-[#003366] font-semibold'>
      {label} {req && <span className='text-[#FF5722]'>*</span>}
    </Label>
    {children}
  </div>
);

export default RequestQuote;
