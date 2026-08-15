import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { VideoPlayer } from './VideoPlayer';
import { ParticleBackground } from './ParticleBackground';

export function FinalCelebration() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1]);

  return (
    <section ref={containerRef} className="relative h-[100dvh] w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Background Video */}
      <motion.div style={{ scale }} className="absolute inset-0 z-0 w-full h-full">
        <VideoPlayer 
          src="/videos/public_videos_grand-celebration.mp4" 
          lazy={true}
        />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Saffron, White, Green Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <ParticleBackground count={100} speed={0.5} colors={['#FF9933', '#FFFFFF', '#138808']} />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto h-full">
        <div className="flex flex-col items-center gap-6 md:gap-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-cinzel text-4xl md:text-6xl lg:text-8xl font-bold tracking-[0.2em] text-white text-shadow-lg"
          >
            80 YEARS
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-cinzel text-4xl md:text-6xl lg:text-8xl font-bold tracking-[0.2em] text-white text-shadow-lg"
          >
            ONE NATION
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: 1.4 }}
            className="font-cinzel text-4xl md:text-6xl lg:text-8xl font-bold tracking-[0.2em] text-saffron text-shadow-lg"
          >
            ONE FUTURE
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 2.5 }}
            className="mt-12 md:mt-20 px-8 py-4 border-t border-b border-white/20 bg-black/30 backdrop-blur-sm"
          >
            <p className="font-sans text-xl md:text-3xl text-white font-light tracking-wide">
              Happy Independence Day, India.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
