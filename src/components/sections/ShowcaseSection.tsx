"use client";

import React from "react";
import { motion } from "framer-motion";

const features = [
  { title: "Pure Crystal Glass", desc: "Crafted from lead-free high-refractive crystal for absolute clarity." },
  { title: "Vacuum Sealed", desc: "Patented zero-oxygen bottling technology for eternal freshness." },
  { title: "Eco-Conscious", desc: "100% recyclable materials with a carbon-negative footprint." },
];

const ShowcaseSection = () => {
  return (
    <section id="showcase" className="showcase-section relative min-h-screen w-full flex items-center bg-transparent overflow-hidden py-32">
      {/* Cinematic Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(165,243,252,0.05)_0%,transparent_70%)] z-0" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        {/* Left Side: Bottle Focal Point (Bottle will rotate here) */}
        <div className="flex flex-col items-center justify-center space-y-12 order-2 lg:order-1">
          <div className="relative h-[600px] w-full flex items-center justify-center">
            {/* Spotlight effect for the bottle */}
            <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-full scale-110 animate-pulse" />
          </div>
          
          <div className="grid grid-cols-3 gap-8 w-full">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="aspect-[3/4] glass-dark rounded-2xl flex items-center justify-center border border-white/5"
              >
                <div className="text-white/10 text-4xl font-black italic">0{i}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="space-y-12 order-1 lg:order-2">
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-accent text-xs font-semibold tracking-[0.5em] uppercase block"
            >
              Masterpiece of Design
            </motion.span>
            <motion.h2
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="text-5xl md:text-7xl font-bold text-white tracking-tighter"
            >
              The Glaciera <br /> <span className="text-white/30">Vessel</span>
            </motion.h2>
          </div>

          <div className="space-y-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="group p-6 rounded-2xl transition-all duration-500 hover:bg-white/5 border border-transparent hover:border-white/10"
              >
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/40 font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="pt-8"
          >
            <button className="px-12 py-6 glass-dark rounded-full text-white text-xs font-bold tracking-[0.3em] uppercase hover:bg-white/10 transition-all active:scale-95">
              Explore Specifications
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;