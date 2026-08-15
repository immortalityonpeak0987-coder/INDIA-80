import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { VideoPlayer } from './VideoPlayer';

export function IndiaRisingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);

  const highlights = [
    { title: "SPACE", delay: 0.2 },
    { title: "TECHNOLOGY", delay: 0.4 },
    { title: "INNOVATION", delay: 0.6 },
    { title: "YOUTH", delay: 0.8 },
  ];

  return (
    <section id="rising" ref={containerRef} className="relative min-h-[100dvh] w-full overflow-hidden bg-navy flex items-center">
      {/* Background Video */}
      <motion.div style={{ scale: videoScale }} className="absolute inset-0 z-0 w-full h-full">
        <VideoPlayer 
          src="/videos/public_videos_india-rising.mp4" 
          lazy={true}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent md:to-black/30" />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 xl:px-24 py-24 flex flex-col justify-center h-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="font-cinzel text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider text-shadow-md mb-4 md:mb-6">
              INDIA RISING
            </h2>
            <p className="text-xl md:text-2xl text-white/70 font-light tracking-wide mb-16 md:mb-24">
              From independence to innovation.
            </p>
          </motion.div>

          <div className="flex flex-col gap-8 md:gap-12">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: item.delay, ease: "easeOut" }}
                className="group flex items-center gap-6"
              >
                <div className="w-12 h-[1px] bg-white/30 group-hover:bg-saffron group-hover:w-24 transition-all duration-500 ease-out" />
                <h3 className="font-cinzel text-2xl md:text-4xl text-white/50 group-hover:text-white tracking-widest transition-colors duration-500">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
