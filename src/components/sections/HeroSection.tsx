"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";

interface HeroSectionProps {
  contentRef: React.RefObject<HTMLDivElement | null>;
  buttonsRef: React.RefObject<HTMLDivElement | null>;
}

const HeroSection = ({ contentRef, buttonsRef }: HeroSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Magnetic effect for buttons
      const buttons = buttonsRef.current?.querySelectorAll("button");
      buttons?.forEach((btn) => {
        btn.addEventListener("mousemove", (e: MouseEvent) => {
          const { clientX, clientY } = e;
          const { left, top, width, height } = btn.getBoundingClientRect();
          const x = clientX - (left + width / 2);
          const y = clientY - (top + height / 2);
          gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: "power2.out" });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        });
      });

      // Staggered text reveals
      const tl = gsap.timeline({ delay: 0.5 });
      tl.fromTo(".hero-label", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
      )
      .fromTo(".hero-title",
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" },
        "-=0.5"
      )
      .fromTo(".hero-description",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=0.8"
      )
      .fromTo(".hero-buttons",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=0.8"
      );
    }, containerRef);

    return () => ctx.revert();
  }, [buttonsRef]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-transparent"
    >
      {/* Background is now global fixed CinematicBackground */}

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-[1.2fr_0.8fr] md:grid-cols-2 items-center gap-6 md:gap-0 pt-24 md:pt-0">
        {/* Left Side: Text Content */}
        <motion.div
          ref={contentRef}
          style={{ y: y1, opacity }}
          className="text-left flex flex-col items-start"
        >
          <div className="overflow-hidden mb-4 md:mb-6">
            <motion.span
              className="hero-label text-accent text-xs md:text-sm font-semibold tracking-[0.3em] md:tracking-[0.5em] uppercase block opacity-0"
            >
              Premium Natural Mineral Water
            </motion.span>
          </div>

          <div className="overflow-hidden mb-6 md:mb-8">
            <motion.h1
              className="hero-title text-[clamp(2.25rem,8vw,8rem)] md:text-8xl lg:text-9xl font-bold tracking-tighter text-white text-shadow-premium leading-[1.1] md:leading-none opacity-0"
            >
              Beyond <br className="hidden lg:block" /> Hydration
            </motion.h1>
          </div>

          <motion.p
            className="hero-description text-white/70 text-base md:text-2xl max-w-2xl mb-8 md:mb-12 font-light leading-relaxed opacity-0 pr-4"
          >
            Crafted from untouched natural sources with exceptional purity and luxury refinement.
          </motion.p>

          <motion.div
            ref={buttonsRef}
            className="hero-buttons flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-8 opacity-0 w-full sm:w-auto"
          >
            <button className="group relative px-8 py-4 md:px-10 md:py-5 bg-white text-black rounded-full overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              <span className="relative z-10 text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase">
                Explore Collection
              </span>
              <div className="absolute inset-0 bg-accent -translate-x-full transition-transform duration-500 group-hover:translate-x-0" />
            </button>
            
            <button className="group relative px-8 py-4 md:px-10 md:py-5 glass-dark rounded-full overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 hover:bg-white/10 text-center">
              <span className="text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase text-white">
                Discover Purity
              </span>
              <div className="absolute inset-0 bg-white/10 -translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side is empty, bottle will be fixed and moved here by GSAP */}
        <div className="hidden lg:block h-[800px]" />
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 md:gap-4 cursor-pointer"
        onClick={() => {
          document.getElementById("source")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] text-white/30 font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-accent/50 to-transparent"
        />
        <ChevronDown className="text-white/20 -mt-2 w-3 h-3 md:w-4 md:h-4" />
      </motion.div>
    </section>
  );
};

export default HeroSection;