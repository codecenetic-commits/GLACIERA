"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import CinematicBottle from "@/components/CinematicBottle";
import CinematicBackground from "@/components/CinematicBackground";
import HeroSection from "@/components/sections/HeroSection";
import SourceSection from "@/components/sections/SourceSection";
import MineralSection from "@/components/sections/MineralSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SustainabilitySection from "@/components/sections/SustainabilitySection";
import CTASection from "@/components/sections/CTASection";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const bottleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure everything is loaded before measuring
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 1024px)",
      isTablet: "(min-width: 768px) and (max-width: 1023px)",
      isMobile: "(max-width: 767px)",
    }, (context) => {
      const { isDesktop, isTablet, isMobile } = context.conditions as any;

      // 1. Initial Hero Entrance
      gsap.fromTo(bottleRef.current,
        { 
          scale: isMobile ? 0.75 : 0.95, 
          opacity: 0, 
          x: isDesktop ? "35vw" : isMobile ? "25vw" : "30vw",
          y: "0vh",
          rotate: 15,
          force3D: true,
        },
        { 
          scale: isMobile ? 0.9 : 1.15, 
          opacity: 1, 
          x: isDesktop ? "25vw" : isMobile ? "18vw" : "22vw",
          rotate: 5,
          duration: 2.5, 
          ease: "power3.out", 
          delay: 1 
        }
      );

      // Constant floating motion on INNER wrapper
      gsap.to(".bottle-float-wrapper", {
        y: -20,
        rotation: 8,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true,
      });

      // 2. MASTER SCROLL TIMELINE
      // Total proportional duration is Hero(1) + Source(1) + Mineral(1) + Process(3) + Showcase(1) + Exp(1) + Sust(1) + CTA(1) = 10
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            // Ensure synchronization is locked on refresh
            self.progress = self.progress;
          }
        }
      });

      // --- TRANSITION TO SOURCE SECTION ---
      tl.to(bottleRef.current, {
        x: isDesktop ? "-25vw" : isMobile ? "0vw" : "-18vw",
        y: isMobile ? "22vh" : "0vh",
        scale: isMobile ? 1 : 1.35,
        rotation: -8,
        duration: 1,
        ease: "power2.inOut",
      })
      // --- TRANSITION TO MINERAL SECTION ---
      .to(bottleRef.current, {
        x: "0vw",
        y: isMobile ? "30vh" : "15vh",
        scale: isMobile ? 0.85 : 1.1,
        rotation: 0,
        duration: 1,
        ease: "power2.inOut",
      })
      .to(".internal-glow", {
        opacity: 1,
        scale: 1,
        duration: 0.5,
      }, "<")
      // --- TRANSITION TO PROCESS SECTION (Enter) ---
      .to(bottleRef.current, {
        x: isDesktop ? "22vw" : isMobile ? "15vw" : "18vw",
        y: isMobile ? "0vh" : "-5vh",
        scale: isMobile ? 0.9 : 1.15,
        rotation: 12,
        duration: 1,
        ease: "power2.inOut",
      })
      .to(".internal-glow", {
        opacity: 0,
        duration: 0.3,
      }, "<")
      // --- MOVEMENT THROUGH PROCESS SECTION (Stay synchronized for 300vh) ---
      .to(bottleRef.current, {
        x: isDesktop ? "20vw" : isMobile ? "12vw" : "16vw",
        y: isMobile ? "10vh" : "0vh",
        rotate: 15,
        duration: 3, 
        ease: "none",
      })
      // --- TRANSITION TO SHOWCASE SECTION ---
      .to(bottleRef.current, {
        x: isDesktop ? "-22vw" : isMobile ? "-10vw" : "-15vw",
        y: "0vh",
        scale: isMobile ? 1.1 : 1.6,
        rotation: 360,
        duration: 1,
        ease: "power2.inOut",
      })
      // --- TRANSITION TO EXPERIENCE SECTION ---
      .to(bottleRef.current, {
        x: "0vw",
        y: isMobile ? "32vh" : "18vh",
        scale: isMobile ? 1 : 1.35,
        rotation: 365,
        duration: 1,
        ease: "power2.inOut",
      })
      // --- TRANSITION TO SUSTAINABILITY ---
      .to(bottleRef.current, {
        x: isDesktop ? "25vw" : isMobile ? "12vw" : "18vw",
        y: "0vh",
        scale: isMobile ? 0.9 : 1.25,
        rotation: 355,
        duration: 1,
        ease: "power2.inOut",
      })
      .to(".bottle-glow", {
        backgroundColor: "rgba(34, 197, 94, 0.25)",
        duration: 0.5,
      }, "<")
      // --- FINAL CTA REVEAL ---
      .to(bottleRef.current, {
        x: "0vw",
        y: isMobile ? "-5vh" : "-10vh",
        scale: isMobile ? 1.4 : 2.1,
        rotation: 360,
        duration: 1,
        ease: "power3.out",
      })
      .to(".bottle-glow", {
        backgroundColor: "rgba(165, 243, 252, 0.3)",
        scale: 1.8,
        opacity: 0.9,
        duration: 0.8,
      }, "<");
    });

    return () => {
      clearTimeout(timer);
      mm.revert();
    };
  }, []);

  return (
    <main className="relative bg-transparent">
      <Navbar />
      
      {/* Global Cinematic Background (Fixed) */}
      <CinematicBackground />

      {/* Global Animated Bottle */}
      <CinematicBottle ref={bottleRef} />

      {/* Sections */}
      <HeroSection 
        contentRef={contentRef} 
        buttonsRef={buttonsRef} 
      />
      <SourceSection />
      <MineralSection />
      <ProcessSection />
      <ShowcaseSection />
      <ExperienceSection />
      <SustainabilitySection />
      <CTASection />
    </main>
  );
}