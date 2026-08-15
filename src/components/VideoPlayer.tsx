import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/src/lib/utils';
import { useInView } from 'motion/react';

interface VideoPlayerProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  fallbackColor?: string;
  className?: string;
  lazy?: boolean;
}

export function VideoPlayer({ 
  src, 
  fallbackColor = 'bg-navy/80', 
  className, 
  lazy = true,
  ...props 
}: VideoPlayerProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Use in-view for lazy loading if requested
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "200px" });
  
  const shouldLoad = !lazy || isInView;

  useEffect(() => {
    if (shouldLoad && videoRef.current && !hasError) {
      // Small delay to ensure it doesn't block main thread too much
      const timer = setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.load();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [shouldLoad, hasError]);

  return (
    <div 
      ref={containerRef}
      className={cn("relative w-full h-full overflow-hidden bg-black", className)}
    >
      {/* Fallback background */}
      <div className={cn(
        "absolute inset-0 transition-opacity duration-1000",
        fallbackColor,
        isLoaded ? "opacity-0" : "opacity-100"
      )} />
      
      {/* Video Element */}
      {shouldLoad && !hasError && (
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-1000",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          {...props}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      
      {/* Fallback pattern if video errors out */}
      {hasError && (
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', 
          backgroundSize: '32px 32px' 
        }} />
      )}
    </div>
  );
}
