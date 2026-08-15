import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { VideoPlayer } from './VideoPlayer';

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="journey" ref={containerRef} className="relative h-[120vh] w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Parallax Video */}
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[120%] -top-[10%]">
        <VideoPlayer 
          src="/videos/public_video_freedom-journey.mp4" 
          lazy={true}
        />
      </motion.div>

      {/* Cinematic Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-black/60 md:bg-black/40 bg-gradient-to-t from-black via-transparent to-black" />

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <h2 className="font-cinzel text-4xl md:text-6xl lg:text-8xl font-bold text-white tracking-widest text-shadow-md mb-6 md:mb-10">
            THE JOURNEY
          </h2>
          <div className="w-12 h-1 bg-saffron mb-8 md:mb-12"></div>
          <p className="font-cinzel text-xl md:text-3xl lg:text-4xl text-white/90 leading-relaxed text-shadow-sm max-w-3xl">
            Freedom was not given.<br/>
            <span className="text-white">It was earned.</span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
