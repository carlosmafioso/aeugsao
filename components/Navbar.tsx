'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Início', href: '/' },
  { name: 'Lucy AI', href: '/lucy' },
  { name: 'Sobre Nós', href: '/sobre' },
  { name: 'Notícias', href: '/noticias' },
  { name: 'Contacto', href: '/contacto' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
              AE
            </div>
            <span className={`font-jakarta font-bold text-xl tracking-tight transition-colors duration-300 ${pathname === '/noticias' && !scrolled ? 'text-brand-primary' : 'text-[#f89823]'}`}>
              UGS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const isSobreHero = pathname === '/sobre' && !scrolled;
              const isNoticiasHero = pathname === '/noticias' && !scrolled;
              const isDarkContext = isSobreHero || isNoticiasHero;
              let textColor = 'text-slate-600';
              
              if (isActive) {
                textColor = isDarkContext ? 'text-white font-bold' : 'text-brand-primary font-bold';
              } else if (isDarkContext) {
                textColor = 'text-white/80 hover:text-white';
              }
              
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${textColor}`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/lucy"
              className={`flex items-center space-x-2 bg-brand-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg shadow-brand-primary/20 hover:-translate-y-1 ${pathname === '/noticias' && !scrolled ? 'hover:bg-blue-700 hover:shadow-blue-700/30' : 'hover:bg-[#f89823] hover:shadow-[#f89823]/30'}`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Falar com a Lucy</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${(pathname === '/sobre' || pathname === '/noticias') && !scrolled ? 'text-white' : 'text-slate-600'} hover:text-brand-primary transition-colors`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-4 text-base font-medium rounded-md ${
                    pathname === link.href
                      ? 'bg-slate-50 text-brand-primary'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-brand-primary'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  href="/lucy"
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-center space-x-2 bg-brand-primary text-white px-5 py-3 rounded-xl text-base font-semibold transition-all duration-300 shadow-lg shadow-brand-primary/20 hover:-translate-y-1 ${pathname === '/sobre' && !scrolled ? 'hover:bg-blue-950 hover:shadow-blue-950/30' : 'hover:bg-[#f89823] hover:shadow-[#f89823]/30'}`}
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Falar com a Lucy</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
