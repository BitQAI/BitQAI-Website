import React from 'react';
import { mockPartners } from '../data/mock';
import { Globe, Brain, Lock, Navigation, ShoppingBag, Database, Server, Shield, type LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Globe, Brain, Lock, Navigation, ShoppingBag, Database, Server, Shield
};

export function Partners() {
  // Duplicate arrays to create continuous infinite scroll effect
  const row1 = [...mockPartners, ...mockPartners];
  
  // Re-shuffle for variety
  const row2Base = [...mockPartners].reverse();
  const row2 = [...row2Base, ...row2Base];
  
  const row3Base = [...mockPartners].sort(() => 0.5 - Math.random());
  const row3 = [...row3Base, ...row3Base];

  return (
    <section className="py-24 bg-white overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="text-2xl font-display text-gray-400 font-medium tracking-wide">Trusted by Global Innovators</h2>
      </div>

      <div className="relative flex flex-col gap-8 group">
        
        {/* Left Fade gradient */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        {/* Right Fade gradient */}
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Marquee Row 1 (LTR) */}
        <div className="flex animate-[marquee-left_30s_linear_infinite] group-hover:[animation-play-state:paused] w-max">
          {row1.map((partner, idx) => {
            const Icon = iconMap[partner.logo] || Globe;
            return (
              <div 
                key={`${partner.id}-${idx}-1`}
                className="flex items-center gap-3 px-8 py-4 mx-4 bg-gray-50 border border-gray-100 rounded-full grayscale hover:grayscale-0 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 w-auto cursor-pointer"
              >
                <Icon className="w-5 h-5 text-gray-700 hover:text-primary-500" />
                <span className="font-semibold text-gray-800 tracking-tight whitespace-nowrap">{partner.name}</span>
              </div>
            );
          })}
        </div>

        {/* Marquee Row 2 (RTL) */}
        <div className="flex animate-[marquee-right_30s_linear_infinite] group-hover:[animation-play-state:paused] w-max">
          {row2.map((partner, idx) => {
            const Icon = iconMap[partner.logo] || Globe;
            return (
              <div 
                key={`${partner.id}-${idx}-2`}
                className="flex items-center gap-3 px-8 py-4 mx-4 bg-gray-50 border border-gray-100 rounded-full grayscale hover:grayscale-0 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 w-auto cursor-pointer"
              >
                <Icon className="w-5 h-5 text-gray-700 hover:text-primary-500" />
                <span className="font-semibold text-gray-800 tracking-tight whitespace-nowrap">{partner.name}</span>
              </div>
            );
          })}
        </div>
        
        {/* Marquee Row 3 (LTR) */}
        <div className="flex animate-[marquee-left_35s_linear_infinite] group-hover:[animation-play-state:paused] w-max">
          {row3.map((partner, idx) => {
            const Icon = iconMap[partner.logo] || Globe;
            return (
              <div 
                key={`${partner.id}-${idx}-3`}
                className="flex items-center gap-3 px-8 py-4 mx-4 bg-gray-50 border border-gray-100 rounded-full grayscale hover:grayscale-0 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 w-auto cursor-pointer"
              >
                <Icon className="w-5 h-5 text-gray-700 hover:text-primary-500" />
                <span className="font-semibold text-gray-800 tracking-tight whitespace-nowrap">{partner.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
