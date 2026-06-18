import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, MessageCircle, Send } from 'lucide-react';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const contactInfo = [
  { icon: MapPin, label: 'Address', value: 'GIDC Industrial Estate, Ahmedabad 382445, Gujarat, India' },
  { icon: Phone, label: 'Phone / WhatsApp', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: Mail, label: 'Email', value: 'info@primebrio.com', href: 'mailto:info@primebrio.com' },
  { icon: Clock, label: 'Business Hours', value: 'Mon–Sat, 9:00 AM – 6:30 PM IST' },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    toast({ title: 'Message Sent', description: 'We\'ll get back to you within 1 business day.' });
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <>
      <SEO
        title='Contact Us'
        description='Contact Primebrio Industries for wire harness and cable assembly enquiries. Based in Ahmedabad, Gujarat. Call, email, or send a WhatsApp message.'
        path='/contact'
      />

      <section className='page-hero'>
        <div className='absolute inset-0 opacity-10' style={{ backgroundImage: `linear-gradient(#4A90E2 1px, transparent 1px), linear-gradient(90deg, #4A90E2 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className='text-[#FF5722] font-semibold text-sm tracking-widest uppercase mb-3'>Get in Touch</p>
            <h1 className='font-heading text-5xl md:text-6xl font-bold text-white mb-5'>Contact Us</h1>
            <p className='text-xl text-gray-300 max-w-2xl'>
              Our engineering team is available Mon–Sat. For urgent enquiries, WhatsApp us directly.
            </p>
          </motion.div>
        </div>
      </section>

      <section className='py-24 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16'>

            {/* Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className='section-heading'>Let's Talk</h2>
              <p className='text-gray-600 mb-10 leading-relaxed'>
                Whether you have a drawing ready to quote or just want to discuss a concept, we're happy to help.
                Send an email, call, or drop us a WhatsApp message.
              </p>

              <div className='space-y-6 mb-10'>
                {contactInfo.map((item) => (
                  <div key={item.label} className='flex items-start gap-4'>
                    <div className='w-10 h-10 bg-[#003366] flex items-center justify-center flex-shrink-0'>
                      <item.icon className='w-5 h-5 text-white' />
                    </div>
                    <div>
                      <p className='text-xs text-gray-500 uppercase tracking-widest mb-1'>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className='text-[#003366] font-semibold hover:text-[#FF5722] transition-colors'>
                          {item.value}
                        </a>
                      ) : (
                        <p className='text-[#003366] font-semibold'>{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href='https://wa.me/919876543210?text=Hi%20Primebrio%2C%20I%20have%20an%20enquiry%20about%20wire%20harness%20manufacturing.'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-3 px-6 py-3 bg-[#25D366] text-white font-semibold hover:bg-[#1ebe5d] transition-colors'
              >
                <MessageCircle className='w-5 h-5' />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className='bg-gray-50 border border-gray-100 p-8'>
                <h3 className='font-heading text-2xl font-bold text-[#003366] mb-8'>Send a Message</h3>
                <form onSubmit={handleSubmit} className='space-y-5'>
                  <div className='space-y-2'>
                    <Label className='text-[#003366] font-semibold'>Name <span className='text-[#FF5722]'>*</span></Label>
                    <Input name='name' value={form.name} onChange={handleChange} required placeholder='Your full name' />
                  </div>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                    <div className='space-y-2'>
                      <Label className='text-[#003366] font-semibold'>Email <span className='text-[#FF5722]'>*</span></Label>
                      <Input name='email' type='email' value={form.email} onChange={handleChange} required placeholder='you@company.com' />
                    </div>
                    <div className='space-y-2'>
                      <Label className='text-[#003366] font-semibold'>Phone</Label>
                      <Input name='phone' type='tel' value={form.phone} onChange={handleChange} placeholder='+91 98765 43210' />
                    </div>
                  </div>
                  <div className='space-y-2'>
                    <Label className='text-[#003366] font-semibold'>Message <span className='text-[#FF5722]'>*</span></Label>
                    <Textarea name='message' value={form.message} onChange={handleChange} required rows={5} placeholder='How can we help you?' />
                  </div>
                  <Button type='submit' disabled={submitting} className='w-full bg-[#FF5722] hover:bg-[#E64A19] text-white font-semibold py-6 text-base disabled:opacity-70'>
                    <Send className='w-5 h-5 mr-2' />
                    {submitting ? 'Sending…' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
