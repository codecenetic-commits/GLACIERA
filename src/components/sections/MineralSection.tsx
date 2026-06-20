"use client";

import React from "react";
import { motion } from "framer-motion";

const minerals = [
  { name: "Calcium", value: "84", unit: "mg/L", desc: "Bone health & structure" },
  { name: "Magnesium", value: "26", unit: "mg/L", desc: "Energy & metabolism" },
  { name: "Potassium", value: "4.2", unit: "mg/L", desc: "pH balance & hydration" },
  { name: "Silica", value: "12", unit: "mg/L", desc: "Skin & hair rejuvenation" },
];

const MineralSection = () => {
  return (
    <section id="mineral" className="mineral-section relative min-h-screen w-full flex items-center bg-transparent overflow-hidden py-24">
      {/* Futuristic Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-12">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent text-[10px] uppercase tracking-[0.6em] mb-4 block"
          >
            Molecular Perfection
          </motion.span>
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-6xl font-bold text-white tracking-tighter"
          >
            Balanced by Nature
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {minerals.map((mineral, i) => (
            <motion.div
              key={mineral.name}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group glass-dark p-8 rounded-3xl border border-white/5 hover:border-accent/20 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="text-accent/40 group-hover:text-accent transition-colors duration-500 mb-6">
                <span className="text-xs tracking-widest uppercase">{mineral.name}</span>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-light text-white tracking-tighter">{mineral.value}</span>
                <span className="text-sm text-white/40">{mineral.unit}</span>
              </div>
              <p className="text-white/40 text-sm font-light leading-relaxed">
                {mineral.desc}
              </p>
              
              {/* Animated Progress Line */}
              <div className="mt-8 h-[1px] w-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "0%" }}
                  transition={{ duration: 1.5, delay: i * 0.1 + 0.5 }}
                  className="h-full w-full bg-gradient-to-r from-transparent via-accent to-transparent"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Bottle Area (Visual Target) */}
        <div className="mt-32 h-[300px] flex items-center justify-center">
          <div className="relative">
            {/* Pulsing ring for the bottle which will be centered here */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-accent/10 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-accent/20 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MineralSection;