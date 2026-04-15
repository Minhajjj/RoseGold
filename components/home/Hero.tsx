"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";
import SplitType from "split-type";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Panel slide in
      gsap.from(leftPanelRef.current, { x: "-100%", duration: 1.2, ease: "power3.out" });
      gsap.from(rightPanelRef.current, { x: "100%", duration: 1.2, ease: "power3.out" });

      // Text reveal
      if (textRef.current) {
        const textSplit = new SplitType(textRef.current, { types: "lines,chars" });
        gsap.from(textSplit.chars, {
          y: 20,
          opacity: 0,
          stagger: 0.03,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.8,
        });
      }

      // Line and CTAs
      gsap.from([lineRef.current, ctaRef.current], {
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        delay: 1.2,
      });

      // Parallax image
      gsap.to(".hero-image", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Subtle pulse texture
      gsap.to(".pulse-texture", {
        opacity: 0.15,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100svh] flex flex-col md:flex-row overflow-hidden">
      {/* Left Panel */}
      <div 
        ref={leftPanelRef} 
        className="w-full md:w-[35%] h-[50vh] md:h-full bg-[var(--color-burgundy)] flex flex-col justify-center px-8 md:px-16 lg:px-24 relative overflow-hidden"
      >
        <div className="pulse-texture absolute inset-0 opacity-[0.08]" 
          style={{ background: "radial-gradient(circle at center, var(--color-mocha) 0%, transparent 70%)" }} />
        
        <div className="relative z-10 font-script text-[var(--color-cream)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight">
          <h1 ref={textRef}>
            Where Beauty<br />Becomes<br />Unforgettable
          </h1>
        </div>

        <div ref={lineRef} className="relative z-10 w-[80px] h-[1px] bg-[var(--color-cream)] my-8 opacity-60" />

        <div ref={ctaRef} className="relative z-10 flex flex-col sm:flex-row gap-6 font-body text-[11px] uppercase tracking-widest text-[var(--color-cream)] mt-4">
          <Link href="/contact" className="relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-[var(--color-rose)] hover:text-[var(--color-rose)] transition-colors inline-block w-max">
            Book Consultation
          </Link>
          <Link href="/services" className="px-6 py-3 border border-[var(--color-cream)] rounded-full hover:bg-[var(--color-cream)] hover:text-[var(--color-burgundy)] transition-colors text-center">
            View Packages
          </Link>
        </div>
      </div>

      {/* Right Panel */}
      <div ref={rightPanelRef} className="w-full md:w-[65%] h-[50vh] md:h-full relative overflow-hidden">
        <div className="absolute inset-[-10%] w-[120%] h-[120%]">
          <Image
            src="/images/luxury_salon.png"
            alt="Rose Gold Studio Ambiance"
            fill
            sizes="(max-width: 768px) 100vw, 65vw"
            className="hero-image object-cover object-center"
            priority
          />
        </div>
      </div>
    </section>
  );
}
