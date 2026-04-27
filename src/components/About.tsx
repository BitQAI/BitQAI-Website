import React from 'react';
import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { mockAboutStrengths } from '../data/mock';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function About() {
  return (
    <section id="about" className="py-32 bg-white selection:bg-primary-100 selection:text-primary-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6 tracking-tight">
            Engineering Digital Value
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed font-light">
            We are a premier software development studio dedicated to transforming complex challenges into elegant, resilient code. From cutting-edge cloud infrastructure to seamless product design, we build the future of software.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {mockAboutStrengths.map((col) => {
            const IconComponent = (LucideIcons as any)[col.icon];
            return (
            <motion.div 
              key={col.id} 
              variants={itemVariants}
              className="group rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 flex flex-col overflow-hidden"
            >
              <div className="w-full h-48 relative overflow-hidden bg-gray-100 shrink-0">
                <img src={col.imageUrl} alt={col.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:-translate-y-1 transition-transform duration-300">
                   {IconComponent && <IconComponent className="w-8 h-8 text-primary-500" />}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold font-display text-gray-900 mb-3">{col.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm flex-1">{col.description}</p>
              </div>
            </motion.div>
          )})}
        </motion.div>
      </div>
    </section>
  );
}
