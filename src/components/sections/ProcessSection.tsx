"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface StepType { title: string; desc: string; }

const steps = [
  {
    title: "Glacial Isolation",
    desc: "Naturally filtered through layers of volcanic rock and glacial sediment for over 5,000 years.",
  },
  {
    title: "Triple Refinement",
    desc: "A proprietary three-stage micro-filtration process that removes microscopic impurities while preserving essential minerals.",
  },
  {
    title: "Atmospheric Protection",
    desc: "Bottled at the source in a controlled vacuum environment to prevent any contact with external air or pollutants.",
  },
];

const ProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="process" ref={containerRef} className="process-section relative h-[300vh] bg-transparent">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Background Visuals */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-accent/10" />
          <div className="absolute top-1/2 left-1/4 w-[1px] h-32 bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
          <div className="absolute top-1/2 left-3/4 w-[1px] h-32 bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-3 h-full items-center">
          {/* Left: Step indicator and text */}
          <div className="lg:col-span-1 space-y-24">
            {steps.map((step, i) => (
              <StepContent 
                key={i} 
                step={step} 
                index={i} 
                progress={scrollYProgress} 
              />
            ))}
          </div>

          {/* Middle: Bottle path (Bottle will be moved here by ScrollTrigger) */}
          <div className="lg:col-span-2 h-full flex items-center justify-center relative">
            {/* Flowing Energy Lines */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full opacity-30" viewBox="0 0 800 600">
                <motion.path
                  d="M 100 300 Q 400 100 700 300"
                  stroke="var(--color-accent)"
                  strokeWidth="0.5"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2 }}
                />
                <motion.path
                  d="M 100 300 Q 400 500 700 300"
                  stroke="var(--color-accent)"
                  strokeWidth="0.5"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, delay: 0.5 }}
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Section Heading */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center">
          <span className="text-accent text-[10px] uppercase tracking-[0.5em] block mb-2 opacity-50">Advanced Refinement</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tighter">The Purity Path</h2>
        </div>
      </div>
    </section>
  );
};

const StepContent = ({ step, index, progress }: { step: StepType; index: number; progress: MotionValue<number> }) => {
  const start = index / 3;
  const end = (index + 1) / 3;
  
  const opacity = useTransform(progress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
  const y = useTransform(progress, [start, start + 0.1, end - 0.1, end], [50, 0, 0, -50]);

  return (
    <motion.div style={{ opacity, y }} className="space-y-4">
      <div className="flex items-center gap-4">
        <span className="flex items-center justify-center w-8 h-8 rounded-full border border-accent/30 text-accent text-xs font-bold">
          {index + 1}
        </span>
        <h3 className="text-2xl font-bold text-white tracking-tight">{step.title}</h3>
      </div>
      <p className="text-white/50 font-light leading-relaxed">
        {step.desc}
      </p>
    </motion.div>
  );
};

export default ProcessSection;