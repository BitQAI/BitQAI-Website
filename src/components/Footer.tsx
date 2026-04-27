import React from 'react';
import { mockFooterLinks } from '../data/mock';

export function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-500 py-12 border-t border-gray-200 text-sm font-light">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm tracking-tighter">S</span>
            </div>
            <span className="font-display font-medium text-gray-900 tracking-widest uppercase">Studio Dev</span>
          </div>
          <p className="max-w-sm mb-6 text-gray-500">
            Building complex, high-performance software solutions for enterprises globally. We transform challenges into clean code.
          </p>
        </div>
        
        {mockFooterLinks.map((group, idx) => (
          <div key={idx}>
            <h4 className="text-gray-900 font-medium mb-4 uppercase tracking-widest text-xs">{group.title}</h4>
            <ul className="flex flex-col gap-2">
              {group.links.map((link, linkIdx) => (
                <li key={linkIdx}><a href={link.url} className="hover:text-primary-500 transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-gray-500">
          &copy; {new Date().getFullYear()} Studio Dev. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Terms of Use</a>
          <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
