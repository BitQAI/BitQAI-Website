import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { mockProcessSteps } from '../data/mock';

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 80%"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="py-32 bg-gray-50 text-gray-900 relative overflow-hidden" ref={containerRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20 md:mb-32"
        >
          <div className="text-primary-600 font-semibold tracking-widest uppercase text-sm mb-4">Co-creation Journey</div>
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6">Seamless Delivery Process</h2>
          <p className="text-lg text-gray-500 font-light">
            We follow a transparent, agile lifecycle to ensure every product we deliver exceeds enterprise expectations.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Background Line */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-[2px] bg-gray-200 -translate-x-1/2 rounded-full" />
          
          {/* Animated Progress Line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-4 bottom-4 w-[2px] bg-primary-500 -translate-x-1/2 origin-top rounded-full shadow-[0_0_10px_rgba(251,146,60,0.5)]"
            style={{ scaleY: lineHeight }}
          />

          <div className="space-y-16 md:space-y-32">
            {mockProcessSteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const IconComponent = (LucideIcons as any)[step.icon];
              return (
                <div key={idx} className={cn(
                  "relative flex flex-col md:flex-row items-center",
                  isEven ? "md:flex-row-reverse" : ""
                )}>
                  {/* Center Node */}
                  <div className="absolute left-8 md:left-1/2 w-10 h-10 bg-white border-4 border-gray-100 rounded-full -translate-x-1/2 flex items-center justify-center z-20 shadow-sm transition-colors duration-500">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="w-3 h-3 bg-primary-500 rounded-full" 
                    />
                  </div>

                  {/* Content Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                    className={cn(
                      "w-full ml-20 md:ml-0 md:w-1/2",
                      isEven ? "md:pl-20" : "md:pr-20"
                    )}
                  >
                    <div className="group bg-white border border-gray-100 rounded-3xl p-8 hover:shadow-2xl hover:shadow-primary-500/10 hover:border-primary-500/30 transition-all duration-500 relative overflow-hidden backdrop-blur-sm">
                      {/* Decorative number */}
                      <div className="absolute -top-4 -right-4 text-8xl font-display font-bold text-gray-900/[0.02] select-none pointer-events-none group-hover:scale-110 transition-transform duration-700 group-hover:text-primary-500/[0.04]">
                        0{idx + 1}
                      </div>
                      
                      {/* Decorative glow */}
                      <div className={cn(
                        "absolute -inset-20 bg-gradient-to-r from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl pointer-events-none",
                        isEven ? "right-auto" : "left-auto"
                      )} />

                      <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-primary-500 mb-6 shadow-sm group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500">
                          {IconComponent && <IconComponent className="w-6 h-6" />}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
                        <div className="text-sm font-semibold text-primary-600 tracking-widest uppercase mb-4">{step.titleZh}</div>
                        <p className="text-gray-500 leading-relaxed font-light text-sm md:text-base">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 md:mt-32 flex justify-center relative z-20"
        >
          <a 
            href="#contact" 
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-primary-500 text-white font-bold text-lg rounded-full overflow-visible transition-all hover:scale-105 shadow-xl hover:shadow-2xl hover:shadow-primary-500/30"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            {/* Animated pulse ring */}
            <div className="absolute inset-0 rounded-full border-2 border-primary-400 animate-ping opacity-30" style={{ animationDuration: '2.5s' }} />
            
            <span className="relative z-10 tracking-wide">Request a Project Quote</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

