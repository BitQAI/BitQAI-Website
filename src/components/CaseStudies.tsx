import React from 'react';
import { motion } from 'motion/react';
import { mockCaseStudies } from '../data/mock';
import { Store, Car, ShieldCheck, type LucideIcon, ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Car,
  Store,
  ShieldCheck
};

export function CaseStudies() {
  return (
    <section id="cases" className="py-32 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-primary-500 font-semibold uppercase tracking-widest mb-4">
              <TrendingUp className="w-5 h-5" />
              <span>Proven Business Impact</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">Catalysts for Growth</h2>
          </div>
          <p className="text-gray-500 font-light max-w-sm">
            Empowering industry leaders to structurally redefine efficiency, scale, and profitability using our ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {mockCaseStudies.map((study, idx) => {
            const Icon = iconMap[study.logo] || Store;
            
            return (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-gray-50 rounded-[2rem] border border-gray-100 hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-500/30 transition-all duration-500 flex flex-col group relative overflow-hidden cursor-pointer hover:-translate-y-2"
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

                {/* Hero Image */}
                {study.imageUrl && (
                  <div className="w-full h-48 relative overflow-hidden bg-gray-200 shrink-0 z-10">
                    <img src={study.imageUrl} alt={study.clientName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                    
                    {/* Header overlaid on image */}
                    <div className="absolute bottom-6 left-6 right-6 flex items-end gap-3 text-white">
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="pb-1">
                        <h4 className="font-bold tracking-wide">{study.clientName}</h4>
                        <div className="text-[10px] text-white/80 font-semibold tracking-wider uppercase">{study.industry}</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative z-10 flex-1 flex flex-col p-8 pt-6">

                  {/* Problem & Solution */}
                  <div className="mb-10 flex-1">
                    <div className="mb-4">
                      <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Challenge</span>
                      <p className="text-gray-600 font-light mt-1 line-clamp-2">"{study.problem}"</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Solution</span>
                      <p className="text-gray-700 font-light text-sm mt-1 line-clamp-2">{study.solution}</p>
                    </div>
                  </div>

                  {/* Visual Data Metrics */}
                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    {study.resultMetrics.map((metric, mIdx) => (
                      <div key={mIdx} className="bg-white rounded-2xl p-4 border border-gray-100 relative overflow-hidden group-hover:border-primary-100 transition-colors shadow-sm">
                        {/* Decorative subtle bar */}
                        <div className={cn(
                          "absolute bottom-0 left-0 h-1 bg-gradient-to-r opacity-50",
                          metric.isUp ? "from-emerald-500/50 to-emerald-400 w-3/4" : "from-primary-500/50 to-primary-400 w-1/2"
                        )} />

                        <div className={cn(
                          "flex items-center gap-1 mb-1 text-2xl font-display font-bold",
                          metric.isUp ? "text-emerald-500" : "text-primary-500"
                        )}>
                          {metric.isUp ? <ArrowUpRight className="w-5 h-5 stroke-[3]" /> : <ArrowDownRight className="w-5 h-5 stroke-[3]" />}
                          <span>{metric.value}</span>
                        </div>
                        <div className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                </div>
                
                {/* View Case Study CTA inside card */}
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 bg-black/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-primary-500 group-hover:border-transparent transition-all duration-300 shadow-sm z-20">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
