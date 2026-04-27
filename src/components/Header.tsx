import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Menu, X, Globe } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | '简'>('EN');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: lang === 'EN' ? 'Projects' : '项目', href: '#projects' },
    // { name: lang === 'EN' ? 'Solutions' : '解决方案', href: '#solutions' },
    // { name: lang === 'EN' ? 'Cases' : '案例', href: '#cases' },
    { name: lang === 'EN' ? 'Cooperation' : '合作', href: '#process' },
    { name: lang === 'EN' ? 'About' : '关于我们', href: '#about' },
    { name: lang === 'EN' ? 'Contact' : '联系我们', href: '#contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out',
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-gradient-to-b from-black/60 to-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center">
        {/* Logo (Left aligned) */}
        <div className="flex items-center justify-start">
          <a href="#" className="flex items-center group">
            <span className={cn(
              "font-display tracking-tighter transition-all duration-300",
              isScrolled ? "text-primary-600" : "text-white"
            )}>
              <span className="font-bold text-3xl">BitQ</span>
              <span className={cn(
                "font-medium tracking-tight text-xl ml-1",
                isScrolled ? "text-gray-800" : "text-gray-200"
              )}>AI</span>
            </span>
          </a>
        </div>

        {/* Desktop Nav (Center aligned) */}
        <nav className="hidden md:flex flex-1 items-center justify-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'text-sm font-medium tracking-wide transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left',
                isScrolled ? 'text-gray-700 hover:text-primary-600' : 'text-gray-200 hover:text-white'
              )}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right side controls (Language & Mobile menu) */}
        <div className="flex items-center justify-end gap-4">
          <button
            onClick={() => setLang(lang === 'EN' ? '简' : 'EN')}
            className={cn(
              "hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border",
              isScrolled 
                ? "border-gray-200 text-gray-700 hover:bg-gray-100" 
                : "border-white/30 text-white hover:bg-white/20"
            )}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang}</span>
          </button>

          <div className="md:hidden flex items-center justify-end gap-4 col-span-2">
            <button
              onClick={() => setLang(lang === 'EN' ? '简' : 'EN')}
              className={cn(
                "flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold",
                isScrolled ? "text-gray-700" : "text-white"
              )}
            >
              <Globe className="w-3.5 h-3.5" />
              {lang}
            </button>
            <button onClick={() => setMobileMenuOpen(true)}>
              <Menu className={cn("w-6 h-6", isScrolled ? "text-gray-900" : "text-white")} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-6 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display font-bold text-2xl text-primary-600 tracking-tighter">Studio<span className="text-gray-800 font-medium">Dev</span></span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-7 h-7 text-gray-900" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-2xl font-display font-bold">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-900 hover:text-primary-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
