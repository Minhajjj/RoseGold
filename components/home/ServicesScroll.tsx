"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";

const services = [
  { id: "01", name: "Premium Bridal", desc: "Complete consultation, hair, makeup, and draping.", image: "/images/bridal_package.png" },
  { id: "02", name: "Hair Styling", desc: "Precision cuts, luxury coloring, and treatments.", image: "/images/beauty_shot.png" },
  { id: "03", name: "Nail Art", desc: "Manicures, pedicures, and intricate gel art.", image: "/images/beauty_shot.png" },
  { id: "04", name: "Makeup", desc: "Party, formal, and editorial makeup looks.", image: "/images/beauty_shot.png" },
  { id: "05", name: "Spa & Body", desc: "Relaxing massages and body polishes.", image: null },
  { id: "06", name: "Skincare", desc: "Deep cleansing facials and skin rejuvenation.", image: null },
];

export default function ServicesScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {


      const getScrollAmount = () => {
        let trackWidth = trackRef.current ? trackRef.current.scrollWidth : 0;
        return Math.max(0, trackWidth - window.innerWidth);
      };

      gsap.to(trackRef.current, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="h-screen w-full relative bg-[var(--color-cream)] overflow-hidden flex flex-col md:flex-row">
      {/* Sidebar Label */}
      <div className="absolute left-0 top-0 bottom-0 w-[60px] hidden md:flex items-center justify-center border-r border-[var(--color-sand)] z-20 bg-[var(--color-cream)]">
        <span className="font-body uppercase text-[11px] tracking-widest text-[var(--color-mocha)] transform -rotate-90 whitespace-nowrap">
          Services
        </span>
      </div>

      {/* Track */}
      <div className="h-full flex items-center md:pl-[60px] z-10 w-full pt-16 md:pt-0">
        <div ref={trackRef} className="flex gap-8 px-6 md:px-12 h-[75%] md:h-[65%] w-max will-change-transform">
          {services.map((svc) => (
            <div 
              key={svc.id} 
              className="w-[300px] md:w-[360px] h-full bg-[var(--color-cream)] border border-[var(--color-sand)] relative flex flex-col group overflow-hidden transition-colors duration-500 hover:border-[var(--color-rose)]"
            >
              {/* Content Top */}
              <div className="p-8 flex-1 flex flex-col">
                <span className="font-heading text-[72px] md:text-[96px] text-[var(--color-sand)] leading-none transition-colors duration-500 group-hover:text-[var(--color-rose)]">
                  {svc.id}
                </span>
                <h3 className="font-heading text-[28px] text-[var(--color-mocha)] mt-4">
                  {svc.name}
                </h3>
                <p className="font-body text-[12px] text-[var(--color-mocha)] mt-2 opacity-70">
                  {svc.desc}
                </p>
                <div className="mt-8">
                  <Link href="/services" className="font-heading italic text-[var(--color-mocha)] text-lg flex items-center gap-2 group-hover:text-[var(--color-rose)] transition-colors">
                    Explore <span className="text-xl">→</span>
                  </Link>
                </div>
              </div>

              {/* Image Bottom */}
              <div className="h-[45%] w-full relative overflow-hidden bg-[var(--color-sand)] bg-opacity-20 mt-auto border-t border-[var(--color-sand)] group-hover:border-[var(--color-rose)] transition-colors duration-500">
                {svc.image ? (
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    sizes="400px"
                    className="object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col pb-4 px-8 justify-end text-[var(--color-mocha)] opacity-30 bg-gradient-to-t from-[var(--color-sand)] to-transparent">
                    <span className="font-script text-2xl">Rose Gold Studio</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
