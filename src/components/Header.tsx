import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Menu, X, Globe } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '关于我们', href: '#about' },
    { name: '项目列表', href: '#projects' },
    { name: '交流合作', href: '#process' },
    { name: '联系我们', href: '#contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out',
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-5' : 'bg-gradient-to-b from-black/60 to-transparent py-8'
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
        <nav className="hidden md:flex flex-1 items-center justify-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'text-base font-semibold tracking-wide transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left py-2',
                isScrolled ? 'text-gray-700 hover:text-primary-600' : 'text-gray-200 hover:text-white'
              )}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right side controls (Language & Mobile menu) */}
        <div className="flex items-center justify-end gap-4">
          <div className="md:hidden flex items-center justify-end gap-4 col-span-2">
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
            <div className="flex justify-between items-center mb-16">
              <span className="font-display font-bold text-3xl text-primary-600 tracking-tighter">BitQ<span className="text-gray-800 font-medium">AI</span></span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-7 h-7 text-gray-900" />
              </button>
            </div>
            <nav className="flex flex-col gap-8 text-3xl font-display font-bold">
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
