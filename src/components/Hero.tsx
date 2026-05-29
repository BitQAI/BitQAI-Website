import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useAnimation } from 'motion/react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const cursorControls = useAnimation();
  const buttonControls = useAnimation();
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const sequence = async () => {
      // 1. Wait a bit after load
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 2. Move cursor near button
      await cursorControls.start({
        opacity: 1,
        x: '0%', // Move to 0
        y: '0%', // Move to 0
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } // Deceleration curve
      });
      
      // 3. Click animation (cursor shrinks slightly, button shrinks slightly)
      setClicked(true);
      await Promise.all([
        cursorControls.start({ scale: 0.9, transition: { duration: 0.1 } }),
        buttonControls.start({ scale: 0.95, transition: { duration: 0.1 } })
      ]);
      
      // 4. Release
      setClicked(false);
      await Promise.all([
        cursorControls.start({ scale: 1, transition: { duration: 0.1 } }),
        buttonControls.start({ scale: 1, transition: { duration: 0.1 } })
      ]);
      
      // 5. Fade out cursor and drift down
      await cursorControls.start({ opacity: 0, y: '50%', transition: { duration: 0.8, delay: 0.2 } });
    };

    sequence();
  }, [cursorControls, buttonControls]);

  // Parallax effect for the background video wrapper
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div 
      ref={containerRef} 
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center"
    >
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full scale-105"
        >
          <source 
            src="http://files.bitqai.com/website/website-homepage-video.mp4" 
            type="video/mp4" 
          />
        </video>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-3xl font-display font-bold text-white tracking-normal mb-3 leading-[.15] md:leading-[1.2] drop-shadow-2xl"
          style={{ textShadow: "0 4px 18px rgba(0,0,0,0.55)" }}
        >
          <span className="block"></span>
          <span className="block mt-6 text-white">用AI重塑效率边界，让所有的想法，<span className="text-orange-500">触手可及</span></span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-2xl sm:text-2xl md:text-3xl lg:text-2xl text-white/80 max-w-2xl mx-auto leading-tight mb-14 font-display font-semibold"

        >
          Make every idea within reach
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 relative"
        >
          {/* Simulated Cursor */}
          <motion.div
            initial={{ opacity: 0, x: '250%', y: '300%' }}
            animate={cursorControls}
            className="absolute z-50 pointer-events-none drop-shadow-2xl"
            style={{ 
              top: '50%', 
              left: '50%', 
              marginLeft: '5px',
              marginTop: '5px' 
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="origin-top-left -rotate-12">
              <path d="M0 0L10.3 35L14.7 20.3L23.4 20L0 0Z" fill="white" stroke="#374151" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: clicked ? 2 : 0.5, 
                opacity: clicked ? 0 : 0 
              }}
              className="absolute -top-6 -left-6 w-12 h-12 border-2 border-white rounded-full mix-blend-overlay"
            />
          </motion.div>

          <motion.a
            animate={buttonControls}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="group relative inline-flex items-center justify-center px-10 py-5 sm:px-12 sm:py-6 bg-primary-500 text-white rounded-full overflow-visible transition-all hover:bg-primary-600 shadow-[0_0_40px_rgba(255,106,0,0.6)]"
          >
            {/* Animated outer ring for more explicit CTA */}
            <div className="absolute inset-0 rounded-full border-2 border-primary-500 animate-ping opacity-60" style={{ animationDuration: '3s' }} />
            
            <span className="relative z-10 tracking-[0.2em] uppercase text-sm sm:text-sm font-display font-semibold">开始体验</span>
          </motion.a>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase font-medium"></span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-white/80"
          />
        </div>
      </motion.div>
    </div>
  );
}

