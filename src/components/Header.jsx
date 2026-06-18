import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { to: '/about', label: 'About' },
  {
    label: 'Services',
    children: [
      { to: '/capabilities', label: 'Capabilities' },
      { to: '/solutions', label: 'Solutions' },
      { to: '/quality', label: 'Quality' },
    ],
  },
  { to: '/industries', label: 'Industries' },
  { to: '/contact', label: 'Contact' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeClass = 'text-white';
  const inactiveClass = 'text-gray-300 hover:text-white';

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#003366]/95 backdrop-blur-md shadow-lg' : 'bg-[#003366]'
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
        <nav className='flex items-center justify-between'>
          {/* Logo */}
          <Link to='/' className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-[#FF5722] flex items-center justify-center flex-shrink-0'>
              <span className='text-white font-heading font-bold text-xl'>P</span>
            </div>
            <div className='flex flex-col'>
              <span className='text-white font-heading font-bold text-lg leading-tight tracking-wide'>
                PRIMEBRIO INDUSTRIES
              </span>
              <span className='text-gray-300 text-xs tracking-widest uppercase'>Pvt Ltd</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className='hidden md:flex items-center gap-7'>
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className='relative'
                  onMouseEnter={() => setDropdown(link.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button className='flex items-center gap-1 text-gray-300 hover:text-white transition-colors text-sm font-medium'>
                    {link.label}
                    <ChevronDown className='w-3.5 h-3.5' />
                  </button>
                  {dropdown === link.label && (
                    <div className='absolute top-full left-0 mt-2 w-44 bg-[#002855] border border-white/10 shadow-xl py-1'>
                      {link.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm transition-colors ${
                              isActive
                                ? 'text-[#FF5722] bg-white/5'
                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${isActive ? activeClass : inactiveClass}`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
            <Link
              to='/rfq'
              className='px-5 py-2 bg-[#FF5722] text-white text-sm font-semibold hover:bg-[#E64A19] transition-colors'
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile toggle */}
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
          <div className='md:hidden mt-4 pb-4 border-t border-white/20 pt-4 flex flex-col gap-1'>
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <p className='px-2 py-2 text-xs text-gray-400 uppercase tracking-widest font-medium'>
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className={({ isActive }) =>
                        `block pl-4 py-2 text-sm transition-colors ${
                          isActive ? 'text-[#FF5722]' : 'text-gray-300 hover:text-white'
                        }`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `block px-2 py-2 text-sm transition-colors ${
                      isActive ? 'text-[#FF5722]' : 'text-gray-300 hover:text-white'
                    }`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              )
            )}
            <Link
              to='/rfq'
              className='mt-2 px-5 py-2.5 bg-[#FF5722] text-white text-sm font-semibold text-center hover:bg-[#E64A19] transition-colors'
              onClick={() => setMenuOpen(false)}
            >
              Request Quote
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
