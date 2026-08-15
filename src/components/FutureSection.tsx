import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ParticleBackground } from './ParticleBackground';

export function FutureSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id="future" ref={containerRef} className="relative h-[80dvh] w-full bg-black overflow-hidden flex flex-col items-center justify-center text-center px-6">
      {/* Background Particles mimicking stars */}
      <ParticleBackground count={80} speed={0.1} colors={['#ffffff', '#aaaaaa', '#555555']} />
      
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-saffron/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div style={{ opacity }} className="relative z-10 flex flex-col items-center justify-center h-full">
        <motion.h2 
          style={{ y: y1 }}
          className="font-cinzel text-3xl md:text-5xl lg:text-6xl text-white/60 tracking-widest mb-8 md:mb-12 font-light"
        >
          THE JOURNEY IS NOT OVER.
        </motion.h2>
        
        <motion.h3 
          style={{ y: y2 }}
          className="font-cinzel text-4xl md:text-6xl lg:text-8xl text-white tracking-widest font-bold text-shadow-md leading-tight"
        >
          THE NEXT CHAPTER<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-white to-india-green">
            IS OURS TO WRITE.
          </span>
        </motion.h3>
      </motion.div>
    </section>
  );
}
