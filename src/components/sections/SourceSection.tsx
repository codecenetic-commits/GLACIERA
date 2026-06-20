"use client";

import React from "react";
import { motion } from "framer-motion";

const SourceSection = () => {
  return (
    <section id="source" className="source-section relative min-h-screen w-full flex items-center bg-transparent overflow-hidden py-24 md:py-32">
      {/* Immersive Mountain Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
        <div className="absolute inset-0 bg-[#0a1520] opacity-50" />
        
        {/* Animated Fog/Atmosphere */}
        <div className="absolute top-1/4 left-0 w-full h-1/2 bg-accent/5 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black to-transparent z-20" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left side: Empty for Bottle placement */}
        <div className="order-2 lg:order-1 h-[400px] md:h-[600px] flex items-center justify-center">
          {/* Bottle will be moved here by ScrollTrigger */}
        </div>

        {/* Right side: Content */}
        <div className="order-1 lg:order-2 text-left space-y-8">
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-accent text-xs md:text-sm font-semibold tracking-[0.4em] uppercase block"
            >
              The Origin
            </motion.span>
          </div>

          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight"
          >
            Untouched <br /> 
            <span className="text-white/40 italic font-light">Mountain Purity</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-white/60 text-lg md:text-xl max-w-xl font-light leading-relaxed"
          >
            Sourced from the deep crystalline aquifers of ancient glaciers, GLACIERA is protected by layers of prehistoric rock, ensuring absolute isolation from the modern world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="pt-8 grid grid-cols-2 gap-8"
          >
            <div>
              <div className="text-3xl font-light text-white tracking-tighter">0%</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Impurities</div>
            </div>
            <div>
              <div className="text-3xl font-light text-white tracking-tighter">100%</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Natural</div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Particle Elements */}
      <div className="absolute top-1/2 right-0 w-1/3 h-1/2 bg-accent/10 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
};

export default SourceSection;