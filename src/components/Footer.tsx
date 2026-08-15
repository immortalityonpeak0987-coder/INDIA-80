import React from 'react';

export function Footer() {
  return (
    <footer className="relative w-full bg-black border-t border-white/10 py-12 md:py-20 flex flex-col items-center justify-center text-center px-6">
      <h4 className="font-cinzel text-xl md:text-2xl font-bold tracking-[0.4em] text-white/90 mb-4">
        INDIA &bull; 1947 &mdash; 2027
      </h4>
      <p className="font-sans text-sm md:text-base text-white/50 tracking-widest mb-8">
        Celebrating 80 Years of Independence
      </p>
      <div className="font-sans text-lg md:text-xl text-saffron tracking-widest font-medium">
        Jai Hind 🇮🇳
      </div>
    </footer>
  );
}
