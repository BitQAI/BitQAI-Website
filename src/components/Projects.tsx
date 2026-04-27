import React from 'react';
import { motion } from 'motion/react';
import { mockProjects } from '../data/mock';
import { ArrowRight, Cloud, ShoppingCart, Truck, ShieldCheck, MessageSquare, ShoppingBag, type LucideIcon } from 'lucide-react';

// A simple Icon mapping tool
const iconMap: Record<string, LucideIcon> = {
  Cloud,
  ShoppingCart,
  Truck,
  ShieldCheck,
  MessageSquare,
  ShoppingBag
};

export function Projects({ onExploreAll }: { onExploreAll?: () => void }) {
  return (
    <section id="projects" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary-500 font-semibold tracking-wider uppercase text-sm mb-3">Ecosystem</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">Core Platforms</h3>
          </motion.div>
          <motion.button
            onClick={(e) => { e.preventDefault(); onExploreAll?.(); }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 group cursor-pointer"
          >
            Explore all products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProjects.map((project, idx) => {
            const Icon = iconMap[project.logo] || Cloud;
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-500 flex flex-col h-full overflow-hidden cursor-pointer"
              >
                {/* Decorative background element on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-50/50 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                
                <div className="relative z-10 flex-1 flex flex-col">
                  {project.imageUrl ? (
                    <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden relative bg-gray-100 shrink-0">
                      <img src={project.imageUrl} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-primary-500 shadow-sm transition-transform duration-300 group-hover:-rotate-6">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-14 h-14 bg-gray-50 group-hover:bg-primary-500 text-gray-600 group-hover:text-white transition-all duration-300 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md">
                      <Icon className="w-7 h-7" />
                    </div>
                  )}
                  <h4 className="text-2xl tracking-tight font-display font-bold text-gray-900 mb-3">{project.name}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-6 flex-1">
                    {project.description}
                  </p>
                </div>
                
                <div className="relative z-10 flex items-center justify-between mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 2).map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full group-hover:bg-white transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Action Cue */}
                  <div className="w-8 h-8 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center opacity-0 -rotate-45 -translate-x-4 group-hover:translate-x-0 group-hover:rotate-0 group-hover:opacity-100 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
                
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
