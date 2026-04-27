import React from 'react';
import { motion } from 'motion/react';
import { mockSolutions } from '../data/mock';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export function Solutions() {
  return (
    <section id="solutions" className="py-32 bg-gray-50 text-gray-900 relative border-t border-gray-100">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Header Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 sticky top-32"
          >
            <div className="text-sm text-primary-500 font-semibold uppercase tracking-widest mb-4">Enterprise Capabilites</div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">
              Solutions built on <br/><span className="text-transparent bg-clip-text bg-gradient-to-br from-primary-600 to-primary-400">real problems.</span>
            </h2>
            <p className="text-gray-600 font-light text-lg mb-8">
              We approach engineering from a business outcomes perspective. Here is how we resolve complex enterprise bottlenecks.
            </p>
          </motion.div>

          {/* Cards Column */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            {mockSolutions.map((solution, idx) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group relative bg-white border border-gray-100 rounded-3xl overflow-hidden transition-all hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-500/30 flex flex-col md:flex-row"
              >
                {/* Image Section */}
                {solution.imageUrl && (
                  <div className="md:w-2/5 shrink-0 relative overflow-hidden bg-gray-100 min-h-[240px]">
                    <img src={solution.imageUrl} alt={solution.title} className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent mix-blend-multiply" />
                  </div>
                )}
                
                {/* Content Section */}
                <div className="p-8 md:p-10 flex-1 flex flex-col justify-between relative">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-gray-900 mb-6 group-hover:text-primary-600 transition-colors">{solution.title}</h3>
                    
                    {/* Problem -> Solution flow */}
                    <div className="mb-5 relative pl-5 border-l-2 border-red-100 group-hover:border-primary-100 transition-colors">
                      <div className="absolute -left-1.5 top-0 w-3 h-3 bg-red-100 rounded-full" />
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">User Problem</div>
                      <div className="text-sm text-gray-700 leading-relaxed">{solution.problem}</div>
                    </div>
                    
                    <div className="mb-6 relative pl-5 border-l-2 border-emerald-100 group-hover:border-emerald-300 transition-colors">
                      <div className="absolute -left-1.5 top-0 w-3 h-3 bg-emerald-100 rounded-full group-hover:bg-emerald-300 transition-colors" />
                      <div className="text-[10px] text-emerald-600 uppercase tracking-wider mb-1 font-semibold">Our Approach</div>
                      <div className="text-sm text-gray-600 font-light leading-relaxed">{solution.description}</div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 mb-6">
                      {solution.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                          <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action */}
                  <div className="flex items-center justify-end">
                    <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:bg-primary-500 group-hover:border-transparent group-hover:scale-110 transition-all shadow-sm">
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
