import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#capabilities', label: 'Capabilities' },
    { href: '#quality', label: 'Quality' },
    { href: '#inquiry', label: 'Request Quote' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#003366]/95 backdrop-blur-md shadow-lg'
          : 'bg-[#003366]'
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
        <nav className='flex items-center justify-between'>
          <a href='#' className='flex items-center gap-3 group'>
            <div className='w-10 h-10 bg-[#FF5722] flex items-center justify-center flex-shrink-0'>
              <span className='text-white font-bold text-xl'>P</span>
            </div>
            <div className='flex flex-col'>
              <span className='text-white font-bold text-lg leading-tight tracking-wide'>
                PRIMEBRIO INDUSTRIES
              </span>
              <span className='text-gray-300 text-xs tracking-widest uppercase'>
                Pvt Ltd
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <div className='hidden md:flex items-center gap-8'>
            {navLinks.slice(0, 2).map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className='text-gray-300 hover:text-white transition-colors text-sm font-medium'
              >
                {label}
              </a>
            ))}
            <a
              href='#inquiry'
              className='px-5 py-2 bg-[#FF5722] text-white text-sm font-semibold hover:bg-[#E64A19] transition-colors'
            >
              Request Quote
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className='md:hidden text-white p-2'
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label='Toggle menu'
          >
            {menuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </button>
        </nav>

        {/* Mobile nav */}
        {menuOpen && (
          <div className='md:hidden mt-4 pb-4 border-t border-white/20 pt-4 flex flex-col gap-4'>
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className='text-gray-300 hover:text-white transition-colors text-sm font-medium'
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
