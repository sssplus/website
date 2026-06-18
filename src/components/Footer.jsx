import React from 'react';
import { MapPin, Mail, Phone, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className='bg-[#001f3f] text-gray-300'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
          {/* Brand */}
          <div>
            <div className='flex items-center gap-3 mb-6'>
              <div className='w-10 h-10 bg-[#FF5722] flex items-center justify-center flex-shrink-0'>
                <span className='text-white font-bold text-xl'>P</span>
              </div>
              <div>
                <div className='text-white font-bold text-lg leading-tight'>PRIMEBRIO INDUSTRIES</div>
                <div className='text-gray-400 text-xs tracking-widest uppercase'>Pvt Ltd</div>
              </div>
            </div>
            <p className='text-sm leading-relaxed text-gray-400 max-w-xs'>
              Precision interconnect solutions for industrial, defence, and space applications.
              Built to IPC/WHMA-A-620 and JSS-51034 standards.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className='text-white font-semibold mb-6 text-sm tracking-widest uppercase'>
              Quick Links
            </h4>
            <ul className='space-y-3 text-sm'>
              {[
                { href: '#capabilities', label: 'Capabilities' },
                { href: '#quality', label: 'Quality Assurance' },
                { href: '#inquiry', label: 'Request a Quote' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className='hover:text-white transition-colors'>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className='text-white font-semibold mb-6 text-sm tracking-widest uppercase'>
              Contact
            </h4>
            <ul className='space-y-4 text-sm'>
              <li className='flex items-start gap-3'>
                <MapPin className='w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5' />
                <span className='text-gray-400'>Ahmedabad, Gujarat, India</span>
              </li>
              <li className='flex items-center gap-3'>
                <Mail className='w-4 h-4 text-[#FF5722] flex-shrink-0' />
                <a href='mailto:info@primebrio.com' className='hover:text-white transition-colors text-gray-400'>
                  info@primebrio.com
                </a>
              </li>
              <li className='flex items-center gap-3'>
                <Phone className='w-4 h-4 text-[#FF5722] flex-shrink-0' />
                <a href='tel:+919876543210' className='hover:text-white transition-colors text-gray-400'>
                  +91 98765 43210
                </a>
              </li>
              <li className='flex items-center gap-3'>
                <Linkedin className='w-4 h-4 text-[#FF5722] flex-shrink-0' />
                <a
                  href='#'
                  className='hover:text-white transition-colors text-gray-400'
                  aria-label='LinkedIn'
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className='mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500'>
          <p>&copy; {new Date().getFullYear()} Primebrio Industries Pvt Ltd. All rights reserved.</p>
          <p>IPC/WHMA-A-620 &nbsp;|&nbsp; RoHS Compliant &nbsp;|&nbsp; JSS-51034 Capable</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
