import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mockProjects } from '../data/mock';
import { ArrowRight, Cloud, ShoppingCart, Truck, ShieldCheck, MessageSquare, ShoppingBag, ExternalLink, X, type LucideIcon } from 'lucide-react';
import type { Project } from '../types/cms';

const iconMap: Record<string, LucideIcon> = {
  Cloud,
  ShoppingCart,
  Truck,
  ShieldCheck,
  MessageSquare,
  ShoppingBag
};

type DetailMedia = {
  project: Project;
  mode: 'images' | 'video';
};

export function Projects({ onExploreAll }: { onExploreAll?: () => void }) {
  const [detailMedia, setDetailMedia] = React.useState<DetailMedia | null>(null);
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [zoomMediaUrl, setZoomMediaUrl] = React.useState<string | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const detailHasImages = detailMedia?.project.detailImages?.length > 0;
  const detailHasVideo = Boolean(detailMedia?.project.detailVideoUrl);

  React.useEffect(() => {
    if (detailMedia?.mode === 'images') {
      setActiveImageIndex(0);
    }
  }, [detailMedia]);

  const openDetails = (project: Project) => {
    if (project.detailVideoUrl) {
      setDetailMedia({ project, mode: 'video' });
      return;
    }
    if (project.detailImages && project.detailImages.length > 0) {
      setDetailMedia({ project, mode: 'images' });
    }
  };

  const closeDetails = () => {
    setDetailMedia(null);
    setZoomMediaUrl(null);
  };

  return (
    <section id="projects" className="py-22 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary-500 font-semibold tracking-wider uppercase text-sm mb-3">2020-2026</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">产品案例</h3>
          </motion.div>
          <motion.button
            onClick={(e) => { e.preventDefault(); onExploreAll?.(); }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 group cursor-pointer"
          >
            查看更多案例
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockProjects.slice(0, 4).map((project, idx) => {
            const Icon = iconMap[project.logo] || Cloud;
            const hasDetail = Boolean((project.detailImages && project.detailImages.length > 0) || project.detailVideoUrl);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-500 flex flex-col h-full overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-50/50 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

                <div className="relative z-10 flex-1 flex flex-col">
                  {project.imageUrl ? (
                    <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden relative bg-gray-100 shrink-0">
                      <img src={project.imageUrl} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      {(project.trialUrl || hasDetail) && (
                        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center px-4">
                          <div className="flex gap-3">
                            {project.trialUrl && (
                              <a
                                href={project.trialUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-primary-500 text-white text-xs font-medium hover:bg-primary-600 transition-colors"
                              >
                                试用
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                            {hasDetail && (
                              <button
                                type="button"
                                onClick={() => openDetails(project)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white text-gray-800 text-xs font-medium hover:bg-gray-100 transition-colors"
                              >
                                查看详情
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-14 h-14 bg-gray-50 group-hover:bg-primary-500 text-gray-600 group-hover:text-white transition-all duration-300 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md">
                      <Icon className="w-7 h-7" />
                    </div>
                  )}
                  <h4 className="text-xl tracking-tight font-display font-bold text-gray-900 mb-3">{project.name}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-6 flex-1">{project.description}</p>
                </div>

                <div className="relative z-10 flex items-center justify-between mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 6).map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full group-hover:bg-white transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* <div className="w-8 h-8 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center opacity-0 -rotate-45 -translate-x-4 group-hover:translate-x-0 group-hover:rotate-0 group-hover:opacity-100 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </div> */}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {detailMedia && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDetails}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div>
                  <div className="text-lg font-semibold text-gray-900">{detailMedia.project.name}</div>
                  <div className="text-xs text-gray-500">
                    {detailHasVideo && detailHasImages
                      ? '视频与图片详情'
                      : detailMedia.mode === 'images'
                      ? '图片详情'
                      : '视频详情'}
                  </div>
                  {detailHasVideo && detailHasImages && (
                    <div className="mt-3 flex items-center gap-2">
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
                <button
                  type="button"
                  onClick={closeDetails}
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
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
                        <img
                          src={detailMedia.project.detailImages[activeImageIndex]}
                          alt={`${detailMedia.project.name} detail`}
                          className="w-full max-h-[600px] object-contain"
                        />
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
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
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
    </section>
  );
}
