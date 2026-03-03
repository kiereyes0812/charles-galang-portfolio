'use client';

import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Works', href: '#works' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'works', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-violet-bright/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo('#home')}
          className="font-display text-lg sm:text-xl tracking-widest relative group"
        >
          <span className="text-gradient">CG</span>
          <span className="text-star-white/60 ml-2 font-body font-light tracking-[0.3em] text-xs uppercase hidden sm:inline">
            Portfolio
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-electric-blue to-violet-neon transition-all duration-300 group-hover:w-full" />
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className={`nav-link font-body font-medium tracking-[0.15em] text-sm uppercase transition-colors duration-200 ${
                  active === link.href.replace('#', '')
                    ? 'text-violet-neon active'
                    : 'text-star-white/60 hover:text-star-white'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <a
              href="/resume/charles-galang-resume.pdf"
              download
              className="px-5 py-2 text-xs font-body font-semibold tracking-[0.2em] uppercase border border-violet-bright/50 text-violet-neon rounded-sm hover:bg-violet-bright/20 hover:border-violet-neon transition-all duration-300 glow-violet"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[1.5px] bg-violet-neon transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-neon-blue transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-violet-neon transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden glass border-t border-violet-bright/20 transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-4 py-4 gap-1">
          {navLinks.map(link => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className={`w-full text-left py-3 px-4 font-body font-medium tracking-[0.2em] text-sm uppercase transition-all duration-200 rounded-sm ${
                  active === link.href.replace('#', '')
                    ? 'text-violet-neon bg-violet-bright/10'
                    : 'text-star-white/60 hover:text-star-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="/resume/charles-galang-resume.pdf"
              download
              className="block py-3 px-4 text-center text-xs font-body font-semibold tracking-[0.2em] uppercase border border-violet-bright/50 text-violet-neon rounded-sm hover:bg-violet-bright/20 transition-all duration-300"
            >
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
