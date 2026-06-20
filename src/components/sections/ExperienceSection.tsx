"use client";

import React from "react";
import { motion } from "framer-motion";

const ExperienceSection = () => {
  return (
    <section className="experience-section relative min-h-screen w-full flex items-center bg-transparent overflow-hidden py-32 px-6">
      {/* Immersive Nature Visuals */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10" />
        {/* Soft flowing water light effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(165,243,252,0.05)_0%,transparent_70%)] animate-pulse" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center max-w-3xl space-y-8 mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent text-xs font-bold tracking-[0.8em] uppercase block"
          >
            A Life Refined
          </motion.span>
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-8xl font-bold text-white tracking-tighter leading-tight"
          >
            The Ultimate <br /> <span className="italic font-light text-white/30 tracking-normal">Sensory Ritual</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/60 text-xl font-light leading-relaxed"
          >
            GLACIERA is not just water. It is a moment of stillness, a return to the essence, and a celebration of absolute purity in every sip.
          </motion.p>
        </div>

        {/* Floating Atmospheric Content Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
          {[
            { label: "Quietude", desc: "Perfect for moments of deep reflection and peace." },
            { label: "Vitality", desc: "Restore your body's natural molecular balance." },
            { label: "Elegance", desc: "A sophisticated addition to the world's finest tables." },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 + 0.5 }}
              className="text-center space-y-4 group"
            >
              <div className="h-[1px] w-12 bg-accent/30 mx-auto transition-all duration-500 group-hover:w-24 group-hover:bg-accent" />
              <h3 className="text-2xl font-light text-white tracking-widest uppercase">{item.label}</h3>
              <p className="text-white/30 text-sm font-light leading-relaxed px-8">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Placeholder for Bottle (fixed element will be moved here) */}
        <div className="mt-32 h-[400px] w-full flex items-center justify-center">
          <div className="relative w-64 h-64">
            {/* Water ripple effect around bottle */}
            <div className="absolute inset-0 border border-accent/10 rounded-full animate-[ping_3s_linear_infinite]" />
            <div className="absolute inset-4 border border-accent/5 rounded-full animate-[ping_4s_linear_infinite]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;