import React from 'react';
import { motion } from 'motion/react';
import { mockTimeline, mockProjects } from '../data/mock';
import {
  Code2,
  ShieldCheck,
  Cloud,
  Smartphone,
  Brain,
  HeartPulse,
  GraduationCap,
  Bot,
  Camera,
  Cpu,
  Store,
  Stethoscope,
  Activity,
  type LucideIcon
} from "lucide-react";

import { cn } from "../lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  ShieldCheck,
  Cloud,
  Smartphone,
  Brain,

  // 项目新增补齐
  HeartPulse,
  GraduationCap,
  Bot,
  Camera,
  Cpu,
  Store,
  Stethoscope,
  Activity
};

export function Timeline() {
  return (
    <section className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4 tracking-tight">项目里程碑</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">持续探索技术边界，构建面向未来的产品与能力。</p>
        </motion.div>

        {/* Removed overflow-hidden to allow tooltips and hover effects to flow naturally */}
        <div className="relative py-20 w-full flex items-center justify-between min-h-[300px]">
          {/* Base inactive line */}
          <div className="absolute left-0 w-full h-[2px] bg-gray-100" />
          
          {/* Active animated line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-primary-400 to-primary-600 origin-left"
          />

          {/* Nodes Container */}
          <div className="relative flex justify-between w-full z-10 font-sans">
            {mockTimeline.map((item, idx) => {
              const project = mockProjects.find(p => p.id === item.projectId);
              if (!project) return null;

              const Icon = iconMap[project.logo] || Cloud;
              const isTop = idx % 2 === 0;

              return (
                <div key={item.id} className="relative flex flex-col items-center flex-1 group cursor-pointer">
                  
                  {/* The Timeline Node (Centered precisely on the line) */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.8 + (idx * 0.2), type: "spring", bounce: 0.4 }}
                    className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-primary-500 relative z-20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,106,0,0.2)] group-hover:border-primary-500 group-hover:bg-primary-50 group-hover:text-primary-600"
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </motion.div>

                  {/* Connecting Line and Content */}
                  <div className={cn(
                    "absolute w-48 text-center transition-all duration-300",
                    isTop ? "bottom-[120%] mb-4 md:mb-8" : "top-[120%] mt-4 md:mt-8"
                  )}>
                    
                    {/* Visual connecting line */}
                    <div className={cn(
                      "absolute left-1/2 -translate-x-1/2 w-[2px] bg-primary-200 z-10 transition-all duration-300 group-hover:bg-primary-400",
                      isTop ? "top-full h-4 md:h-8" : "bottom-full h-4 md:h-8"
                    )} />

                    <div className="text-xl md:text-2xl font-display font-bold text-gray-900 group-hover:text-primary-600 transition-colors drop-shadow-sm">{project.publishDate}</div>
                    
                    {/* Rich Product Card (Appears on hover) */}
                    <div className={cn(
                      "absolute left-1/2 -translate-x-1/2 opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-500 w-72 z-[60]",
                      isTop ? "bottom-full mb-6 translate-y-4 group-hover:translate-y-0" : "top-full mt-6 -translate-y-4 group-hover:translate-y-0"
                    )}>
                      {/* Arrow */}
                      <div className={cn(
                        "absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-white border border-gray-100 rotate-45",
                        isTop ? "-bottom-2 border-t-0 border-l-0" : "-top-2 border-b-0 border-r-0"
                      )} style={{ zIndex: 1 }}/>

                      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 relative z-10 w-full h-full text-left">
                        <div className="h-32 w-full relative overflow-hidden">
                          <img src={project.imageUrl} alt={project.name} className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent" />
                          <div className="absolute bottom-3 left-4 text-white font-display font-bold text-lg">{project.name}</div>
                        </div>
                        <div className="p-4 relative bg-white">
                          <div className="text-xs text-primary-600 font-bold tracking-widest uppercase mb-2">{project.publishDate} Milestone</div>
                          <div className="text-gray-600 leading-relaxed font-light text-sm">{project.description}</div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
