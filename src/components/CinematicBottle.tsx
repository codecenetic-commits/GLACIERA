"use client";

import React, { forwardRef } from "react";
import Image from "next/image";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface CinematicBottleProps {
  // Add props if needed for specific section states
}

const CinematicBottle = forwardRef<HTMLDivElement, CinematicBottleProps>((props, ref) => {
  return (
    <div 
      ref={ref}
      className="fixed z-[40] pointer-events-none flex justify-center items-center will-change-transform"
      style={{
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%) translate3d(0,0,0)",
        transformStyle: "preserve-3d",
      }}
    >
      <div className="bottle-float-wrapper relative w-[210px] h-[440px] sm:w-[340px] sm:h-[580px] md:w-[520px] md:h-[860px] lg:w-[580px] lg:h-[920px] will-change-transform">
        {/* Cinematic Glow behind bottle */}
        <div className="bottle-glow absolute inset-0 bg-accent/20 blur-[70px] md:blur-[140px] rounded-full scale-90 opacity-50 translate-z-[-1px]" />
        
        <Image
          src="/assets/logo.png"
          alt="Premium Glaciera Bottle"
          fill
          className="object-contain drop-shadow-[0_0_30px_rgba(165,243,252,0.2)] md:drop-shadow-[0_0_50px_rgba(165,243,252,0.3)] translate-z-[10px]"
          priority
        />
        
        {/* Soft Reflection Effect */}
        <div className="absolute -bottom-10 md:-bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-10 md:h-20 bg-accent/10 blur-[20px] md:blur-[40px] rounded-[100%] scale-y-50 opacity-50 translate-z-[0px]" />
        
        {/* Internal Glow (for Composition section) */}
        <div className="internal-glow absolute inset-0 bg-accent/30 blur-3xl rounded-full scale-50 opacity-0 translate-z-[5px]" />
      </div>
    </div>
  );
});

CinematicBottle.displayName = "CinematicBottle";

export default CinematicBottle;