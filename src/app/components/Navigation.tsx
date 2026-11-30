'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from './Logo';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav-gaming fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-2' : 'py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="group flex items-center">
            <Logo
              variant="compact"
              height={isScrolled ? 38 : 44}
              className="transition-all duration-300 opacity-90 group-hover:opacity-100"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/games/the-brave-and-the-cold" className="nav-link nav-featured">The Brave and the Cold <span className="nav-live"/></Link>
            <Link href="/games/the-brave-and-the-cold#development-log" className="nav-link">Field Notes</Link>
            <Link href="/studio" className="nav-link">Studio</Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-neutral-400 hover:text-white p-2 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-5 flex flex-col justify-center gap-1.5">
              <span className={`block h-px bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
              <span className={`block h-px bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}/>
              <span className={`block h-px bg-current transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <div className="glass-effect rounded-lg p-4 space-y-1">
            <Link href="/studio" className="block px-3 py-2.5 rounded-md text-neutral-400 hover:text-white hover:bg-white/5 transition-colors text-sm" onClick={() => setIsMobileMenuOpen(false)}>Studio</Link>
            <Link href="/games/the-brave-and-the-cold" className="block px-3 py-2.5 rounded-md text-neutral-400 hover:text-white hover:bg-white/5 transition-colors text-sm" onClick={() => setIsMobileMenuOpen(false)}>The Brave and the Cold</Link>
            <Link href="/games/the-brave-and-the-cold#development-log" className="block px-3 py-2.5 rounded-md text-neutral-400 hover:text-white hover:bg-white/5 transition-colors text-sm" onClick={() => setIsMobileMenuOpen(false)}>Field Notes</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
