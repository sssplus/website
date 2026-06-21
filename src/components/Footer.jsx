import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className='bg-[#001f3f] text-gray-300'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-10'>
          {/* Brand */}
          <div className='md:col-span-2'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='w-10 h-10 bg-[#FF5722] flex items-center justify-center flex-shrink-0'>
                <span className='text-white font-heading font-bold text-xl'>P</span>
              </div>
              <div>
                <div className='text-white font-heading font-bold text-lg leading-tight'>
                  PRIMEBRIO INDUSTRIES
                </div>
                <div className='text-gray-400 text-xs tracking-widest uppercase'>Pvt Ltd</div>
              </div>
            </div>
            <p className='text-sm leading-relaxed text-gray-400 max-w-sm mb-6'>
              Precision wire harness and cable assembly manufacturer in Ahmedabad, India.
              Built to IPC/WHMA-A-620, RoHS, and JSS-51034 standards for defence, space,
              and industrial applications.
            </p>
            <div className='flex items-center gap-4'>
              <a
                href='https://www.linkedin.com/company/primebrio'
                target='_blank'
                rel='noopener noreferrer'
                className='text-gray-400 hover:text-white transition-colors'
                aria-label='LinkedIn'
              >
                <Linkedin className='w-5 h-5' />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className='text-white font-heading font-semibold mb-5 text-sm tracking-widest uppercase'>
              Company
            </h4>
            <ul className='space-y-3 text-sm'>
              {[
                { to: '/about', label: 'About Us' },
                { to: '/capabilities', label: 'Capabilities' },
                { to: '/solutions', label: 'Solutions' },
                { to: '/quality', label: 'Quality' },
                { to: '/industries', label: 'Industries' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className='text-gray-400 hover:text-white transition-colors'>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className='text-white font-heading font-semibold mb-5 text-sm tracking-widest uppercase'>
              Contact
            </h4>
            <ul className='space-y-4 text-sm'>
              <li className='flex items-start gap-3'>
                <MapPin className='w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5' />
                <span className='text-gray-400'>GIDC Industrial Estate,<br />Ahmedabad 382445, Gujarat</span>
              </li>
              <li className='flex items-center gap-3'>
                <Phone className='w-4 h-4 text-[#FF5722] flex-shrink-0' />
                <a href='tel:+919876543210' className='text-gray-400 hover:text-white transition-colors'>
                  +91 98765 43210
                </a>
              </li>
              <li className='flex items-center gap-3'>
                <Mail className='w-4 h-4 text-[#FF5722] flex-shrink-0' />
                <a href='mailto:info@primebrio.com' className='text-gray-400 hover:text-white transition-colors'>
                  info@primebrio.com
                </a>
              </li>
            </ul>
            <Link
              to='/rfq'
              className='mt-6 inline-block px-5 py-2.5 bg-[#FF5722] text-white text-sm font-semibold hover:bg-[#E64A19] transition-colors'
            >
              Request a Quote →
            </Link>
          </div>
        </div>

        <div className='mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500'>
          <p>&copy; {new Date().getFullYear()} Primebrio Industries Pvt Ltd. All rights reserved.</p>
          <p>IPC/WHMA-A-620 &nbsp;·&nbsp; RoHS Compliant &nbsp;·&nbsp; JSS-51034 Capable &nbsp;·&nbsp; Made in India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
