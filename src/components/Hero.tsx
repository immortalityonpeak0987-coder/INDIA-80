import React from 'react';
import { motion } from 'motion/react';
import { VideoPlayer } from './VideoPlayer';

export function Hero() {
  return (
    <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <VideoPlayer 
        src="/videos/public_videos_india-awakening.mp4" 
        lazy={false} // Load immediately since it's above fold
        className="absolute inset-0 z-0"
      />
      
      {/* Cinematic Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-navy/40 via-black/50 to-black/80" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="font-cinzel text-7xl md:text-9xl lg:text-[12rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 tracking-tight leading-none text-shadow-lg mb-4">
            80
          </span>
          <span className="font-cinzel text-xl md:text-3xl lg:text-4xl font-semibold tracking-[0.3em] text-saffron mb-6 md:mb-8 text-shadow-md">
            YEARS OF FREEDOM
          </span>
          
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent mb-6" />
          
          <span className="text-sm md:text-lg tracking-[0.4em] text-white/80 font-medium mb-10 md:mb-16">
            INDIA &bull; 1947 &mdash; 2027
          </span>

          <p className="text-base md:text-xl lg:text-2xl text-white/70 max-w-2xl font-light leading-relaxed mb-16 px-4">
            From the courage that won freedom<br/>
            to the vision shaping tomorrow.
          </p>

          <a 
            href="#journey"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-medium tracking-widest text-xs md:text-sm text-white overflow-hidden rounded-sm border border-white/20 bg-black/20 backdrop-blur-sm transition-all hover:bg-white hover:text-black"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-white"></span>
            <span className="relative">BEGIN THE JOURNEY</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
