"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiCheckLine } from "react-icons/ri";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";

export default function FeaturedPackage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Content slide in
      gsap.from(contentRef.current, {
        opacity: 0,
        x: 60,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full flex flex-col md:flex-row bg-[var(--color-burgundy)] min-h-[80vh] overflow-hidden">
      {/* Left: Image with Overlay */}
      <div className="w-full md:w-1/2 relative h-[50vh] md:h-auto overflow-hidden">
        {/* The Image */}
        <Image
          src="/images/bridal_package.png"
          alt="Premium Bridal Package"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top grayscale"
        />
        {/* The Tint Overlay defined by user: CSS mix-blend-mode: multiply on a rose gold div */}
        <div className="absolute inset-0 bg-[var(--color-rose)] mix-blend-multiply opacity-80" />
      </div>

      {/* Right: Content */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-16 lg:p-24 relative overflow-hidden">
        {/* Decorative background monogram or faint script */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-script text-[180px] text-[var(--color-mocha)] opacity-10 whitespace-nowrap pointer-events-none select-none">
          Elegance
        </div>

        <div ref={contentRef} className="relative z-10 max-w-md w-full">
          <div className="font-body text-[11px] uppercase tracking-[0.2em] text-[var(--color-gold)] mb-6">
            Premium Bridal Package
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-[var(--color-cream)] leading-tight mb-4">
            The Complete<br />Bridal Experience
          </h2>
          <div className="font-heading text-3xl text-[var(--color-gold)] mb-8">
            From PKR 45,000
          </div>
          
          <ul className="flex flex-col gap-4 font-body text-[13px] text-[var(--color-cream)] font-light mb-10">
            {[
              "In-depth Vision Consultation",
              "Pre-wedding Skincare Regimen (2 Sessions)",
              "HD Flawless Makeup & Setting",
              "Intricate Hair Styling & Jewelry Setting",
              "Dupatta Draping & Final Touches",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <RiCheckLine className="w-5 h-5 text-[var(--color-rose)] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="inline-block bg-[var(--color-rose)] text-[var(--color-cream)] font-body uppercase tracking-widest text-[11px] px-8 py-4 rounded-full hover:bg-[var(--color-cream)] hover:text-[var(--color-burgundy)] transition-colors">
            Book Your Package <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
