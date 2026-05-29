import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Cloud, ShoppingCart, Truck, ShieldCheck, MessageSquare, ShoppingBag, ExternalLink, type LucideIcon } from 'lucide-react';
import { mockProjects } from '../data/mock';
import type { Project } from '../types/cms';

const iconMap: Record<string, LucideIcon> = {
  Cloud, ShoppingCart, Truck, ShieldCheck, MessageSquare, ShoppingBag
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AllProductsModal({ isOpen, onClose }: Props) {
  const [detailMedia, setDetailMedia] = React.useState<{ project: Project; mode: 'images' | 'video' } | null>(null);
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [zoomMediaUrl, setZoomMediaUrl] = React.useState<string | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const detailHasImages = detailMedia?.project.detailImages?.length > 0;
  const detailHasVideo = Boolean(detailMedia?.project.detailVideoUrl);

  const openDetails = (project: Project) => {
    if (project.detailVideoUrl) {
      setDetailMedia({ project, mode: 'video' });
      setActiveImageIndex(0);
      return;
    }
    if (project.detailImages && project.detailImages.length > 0) {
      setDetailMedia({ project, mode: 'images' });
      setActiveImageIndex(0);
    }
  };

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
    <>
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
                <h3 className="text-2xl font-display font-bold text-gray-900">探索全部平台</h3>
                <p className="text-gray-500 text-sm mt-1">一站式了解我们的产品矩阵与核心能力</p>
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
                        {/* <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-white/90 backdrop-blur flex items-center justify-center text-primary-600 shadow-sm">
                          <Icon className="w-4 h-4" />
                        </div> */}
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
                          
                          <div className="flex items-center gap-2">
                            {project.trialUrl && (
                              <a
                                href={project.trialUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-primary-500 text-white text-xs font-medium hover:bg-primary-600 transition-colors"
                              >
                                试用
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                            {((project.detailImages && project.detailImages.length > 0) || project.detailVideoUrl) && (
                              <button
                                type="button"
                                onClick={() => openDetails(project)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-xs font-medium hover:bg-gray-50 transition-colors"
                              >
                                查看详情
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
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

    <AnimatePresence>
      {detailMedia && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailMedia(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col gap-3 px-6 py-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold text-gray-900">{detailMedia.project.name}</div>
                  <div className="text-xs text-gray-500">
                    {detailHasVideo && detailHasImages
                      ? '视频与图片详情'
                      : detailMedia.mode === 'images'
                      ? '图片详情'
                      : '视频详情'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailMedia(null)}
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {detailHasVideo && detailHasImages && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDetailMedia({ project: detailMedia.project, mode: 'video' })}
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${detailMedia.mode === 'video' ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    视频
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDetailMedia({ project: detailMedia.project, mode: 'images' });
                      setActiveImageIndex(0);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${detailMedia.mode === 'images' ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    图片
                  </button>
                </div>
              )}
            </div>
            <div className="p-6">
              {detailMedia.mode === 'video' && detailHasVideo && (
                <div className="flex flex-col gap-4 lg:flex-row">
                  {detailHasImages && (
                    <aside className="w-full lg:w-44 flex-shrink-0 rounded-3xl border border-gray-200 bg-gray-50 p-4 space-y-4">
                      <div className="space-y-1">
                        <div className="text-xs text-gray-500 uppercase tracking-[0.2em]">图片预览</div>
                        <div className="text-sm font-semibold text-gray-900">共 {detailMedia.project.detailImages!.length} 张</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setDetailMedia({ project: detailMedia.project, mode: 'images' });
                          setActiveImageIndex(0);
                        }}
                        className="w-full rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                      >
                        切换到图片模式
                      </button>
                      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                        {detailMedia.project.detailImages!.map((img, index) => (
                          <button
                            key={img}
                            type="button"
                            onClick={() => {
                              setActiveImageIndex(index);
                              setDetailMedia({ project: detailMedia.project, mode: 'images' });
                            }}
                            className="rounded-2xl overflow-hidden border border-gray-200"
                          >
                            <img src={img} alt={`thumb-${index}`} className="w-full h-20 object-cover" />
                          </button>
                        ))}
                      </div>
                    </aside>
                  )}

                  <div className="flex-1">
                    <button
                      type="button"
                      onClick={() => setZoomMediaUrl(detailMedia.project.detailVideoUrl!)}
                      className="w-full rounded-3xl overflow-hidden border border-gray-100 bg-black"
                    >
                      <video
                        ref={videoRef}
                        src={detailMedia.project.detailVideoUrl}
                        controls
                        muted
                        loop
                        className="w-full max-h-[600px] object-contain"
                        onMouseEnter={() => { void videoRef.current?.play(); }}
                        onMouseLeave={() => { videoRef.current?.pause(); }}
                      />
                    </button>
                  </div>
                </div>
              )}
              {detailMedia.mode === 'images' && detailHasImages && (
                <div className="flex gap-4">
                  <div className="w-24 flex-shrink-0 flex flex-col gap-2 max-h-[600px] overflow-y-auto">
                    {detailMedia.project.detailImages!.map((img, i) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImageIndex(i)}
                        className={`rounded-lg overflow-hidden border transition-all shrink-0 w-full h-24 ${i === activeImageIndex ? 'border-primary-500 border-2' : 'border-gray-200'}`}
                      >
                        <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>

                  <div className="flex-1">
                    <button
                      type="button"
                      onClick={() => setZoomMediaUrl(detailMedia.project.detailImages![activeImageIndex])}
                      className="w-full rounded-xl overflow-hidden border border-gray-100 bg-gray-50 inline-flex items-center justify-center"
                    >
                      <img src={detailMedia.project.detailImages[activeImageIndex]} alt="detail" className="w-full max-h-[600px] object-contain" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

    <AnimatePresence>
      {zoomMediaUrl && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomMediaUrl(null)}
            className="absolute inset-0 bg-black/80"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-5xl"
          >
            {zoomMediaUrl.endsWith('.mp4') ? (
              <video src={zoomMediaUrl} controls autoPlay className="w-full max-h-[85vh] rounded-xl bg-black" />
            ) : (
              <img src={zoomMediaUrl} alt="zoom media" className="w-full max-h-[85vh] object-contain rounded-xl bg-black" />
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  );
}
