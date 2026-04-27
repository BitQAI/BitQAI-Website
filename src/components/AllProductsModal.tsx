import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Cloud, ShoppingCart, Truck, ShieldCheck, MessageSquare, ShoppingBag, type LucideIcon } from 'lucide-react';
import { mockProjects } from '../data/mock';

const iconMap: Record<string, LucideIcon> = {
  Cloud, ShoppingCart, Truck, ShieldCheck, MessageSquare, ShoppingBag
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AllProductsModal({ isOpen, onClose }: Props) {
  // Prevent body scrolling when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 px-8 border-b border-gray-100 bg-white sticky top-0 z-10">
              <div>
                <h3 className="text-2xl font-display font-bold text-gray-900">Explore All Platforms</h3>
                <p className="text-gray-500 text-sm mt-1">Discover our comprehensive enterprise ecosystem.</p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List Body */}
            <div className="overflow-y-auto p-6 md:p-8 bg-gray-50">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockProjects.map((project, idx) => {
                  const Icon = iconMap[project.logo] || Cloud;
                  return (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={project.id}
                      className="bg-white rounded-3xl p-4 flex flex-col sm:flex-row gap-6 hover:shadow-xl hover:shadow-primary-500/10 border border-gray-100 transition-all group cursor-pointer"
                    >
                      {/* Image Thumbnail */}
                      <div className="w-full sm:w-40 h-40 sm:h-full shrink-0 rounded-2xl overflow-hidden relative bg-gray-100">
                        {project.imageUrl && (
                          <img src={project.imageUrl} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        )}
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                        <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-white/90 backdrop-blur flex items-center justify-center text-primary-600 shadow-sm">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex flex-col py-2 pr-2">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h4 className="text-xl font-display font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {project.name}
                          </h4>
                          <span className="shrink-0 text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md">
                            {project.publishDate.substring(0, 4)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-sm mb-4">
                          {project.description}
                        </p>
                        
                        <div className="relative z-10 flex items-center justify-between mt-auto">
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag, tIdx) => (
                              <span key={tIdx} className="px-2 py-1 bg-primary-50/50 text-primary-600 text-[10px] uppercase tracking-wider font-semibold rounded-md">
                                {tag}
                              </span>
                            ))}
                          </div>
                          
                          {/* Animated Arrow */}
                          <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-primary-500 group-hover:text-white group-hover:border-transparent transition-all">
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
