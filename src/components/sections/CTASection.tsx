"use client";

import React from "react";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section id="cta" className="cta-section relative h-screen w-full flex flex-col items-center justify-center bg-transparent overflow-hidden px-6">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(165,243,252,0.08)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-accent/5 to-transparent" />
        
        {/* Animated Fog */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-[300px] bg-accent/5 blur-[120px] rounded-[100%] animate-pulse" />
      </div>

      <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto">
        <div className="space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent text-xs md:text-sm font-bold tracking-[0.6em] uppercase block"
          >
            A New Standard of Luxury
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter leading-none"
          >
            Experience <br /> <span className="text-shadow-premium">The Purity</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/50 text-xl md:text-2xl font-light max-w-2xl mx-auto"
        >
          Join the exclusive circle of those who understand that hydration is just the beginning.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8"
        >
          <button className="px-12 py-6 bg-white text-black rounded-full text-xs font-bold tracking-[0.3em] uppercase hover:scale-105 transition-all shadow-[0_0_50px_rgba(255,255,255,0.2)]">
            Shop Collection
          </button>
          <button className="px-12 py-6 glass-dark text-white rounded-full text-xs font-bold tracking-[0.3em] uppercase hover:bg-white/10 transition-all">
            Find Boutique
          </button>
        </motion.div>
      </div>

      {/* Footer minimal info */}
      <div className="absolute bottom-12 w-full max-w-7xl px-12 flex justify-between items-center text-[10px] tracking-widest text-white/20 uppercase font-medium">
        <div>© 2026 Glaciera Mineral Water</div>
        <div className="flex gap-8">
          <span className="hover:text-white transition-colors cursor-pointer">Instagram</span>
          <span className="hover:text-white transition-colors cursor-pointer">Terms</span>
        </div>
      </div>
    </section>
  );
};

export default CTASection;