"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Shield, Recycle, Droplets } from "lucide-react";

const stats = [
  { icon: Leaf, title: "Carbon Negative", desc: "Offsetting 150% of our carbon footprint through global reforestation." },
  { icon: Recycle, title: "Circular Loop", desc: "100% recyclable crystal glass and biodegradable shipping materials." },
  { icon: Droplets, title: "Aquifer Care", desc: "Withdrawing only 0.1% of annual recharge to ensure ecosystem stability." },
  { icon: Shield, title: "Certified Pure", desc: "Exceeding international sustainability and purity standards." },
];

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className="sustainability-section relative min-h-screen w-full flex items-center bg-transparent overflow-hidden py-32">
      {/* Nature Glow Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0a200f] to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Left Side: Content */}
          <div className="space-y-12">
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-green-400 text-xs font-bold tracking-[0.5em] uppercase block"
              >
                Our Commitment
              </motion.span>
              <motion.h2
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                className="text-5xl md:text-7xl font-bold text-white tracking-tighter"
              >
                Luxury <br /> Without <span className="text-green-400/50">Compromise</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-white/50 text-xl font-light leading-relaxed max-w-xl"
            >
              We believe that true luxury is sustainable. GLACIERA is dedicated to preserving the very glaciers that give us life, ensuring that nature remains untouched for generations to come.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 glass-dark rounded-2xl border border-white/5 space-y-4"
                >
                  <stat.icon className="text-green-400 w-6 h-6" />
                  <h3 className="text-lg font-bold text-white">{stat.title}</h3>
                  <p className="text-white/30 text-xs font-light leading-relaxed">{stat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Bottle Focal Point (Bottle will be centered here with green glow) */}
          <div className="relative h-[600px] flex items-center justify-center order-first lg:order-last">
            <div className="absolute inset-0 bg-green-500/5 blur-[120px] rounded-full scale-75 animate-pulse" />
            
            {/* Eco Infographic Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-96 h-96 border border-green-500/10 rounded-full border-dashed"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;