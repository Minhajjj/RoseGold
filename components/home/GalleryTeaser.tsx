"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";

const images = [
  { src: "/images/beauty_shot.png", top: "10%", left: "15%", width: "20vw", height: "30vw", speed: 0.1, zIndex: 10 },
  { src: "/images/bridal_package.png", top: "20%", left: "45%", width: "15vw", height: "20vw", speed: -0.15, zIndex: 5 },
  { src: "/images/luxury_salon.png", top: "40%", left: "70%", width: "22vw", height: "15vw", speed: 0.2, zIndex: 8 },
  { src: "/images/beauty_shot.png", top: "60%", left: "20%", width: "18vw", height: "25vw", speed: -0.05, zIndex: 12 },
  { src: "/images/bridal_package.png", top: "55%", left: "50%", width: "25vw", height: "35vw", speed: 0.15, zIndex: 20 },
];

export default function GalleryTeaser() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      imageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const speed = images[idx].speed;
        
        gsap.to(el, {
          y: () => -100 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[var(--color-cream)] h-[120vh] relative overflow-hidden py-24 hidden md:block">
      {/* Background Title */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-script text-[15vw] text-[var(--color-sand)] opacity-30 select-none pointer-events-none whitespace-nowrap">
        The Portfolio
      </div>

      {images.map((img, idx) => (
        <div
          key={idx}
          ref={el => { imageRefs.current[idx] = el; }}
          className="absolute group perspective-1000"
          style={{
            top: img.top,
            left: img.left,
            width: img.width,
            height: img.height,
            zIndex: img.zIndex,
          }}
        >
          <div className="w-full h-full relative transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-4 shadow-lg group-hover:shadow-2xl">
            {/* The Image */}
            <Image
              src={img.src}
              alt="Gallery Teaser"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
            {/* Hover overlay border */}
            <div className="absolute inset-2 border border-[var(--color-rose)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-95 group-hover:scale-100" />
            
            {/* Overlay Title */}
            <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <span className="text-[var(--color-cream)] font-heading italic text-xl">View Details</span>
            </div>
          </div>
        </div>
      ))}

      {/* Explore Link */}
      <div className="absolute bottom-16 right-24 z-50">
        <Link href="/gallery" className="font-heading italic text-2xl text-[var(--color-mocha)] hover:text-[var(--color-rose)] transition-colors flex items-center gap-4 group">
          Explore Gallery 
          <span className="w-12 h-[1px] bg-[var(--color-mocha)] group-hover:bg-[var(--color-rose)] group-hover:w-16 transition-all duration-300 relative">
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-[var(--color-mocha)] group-hover:border-[var(--color-rose)] rotate-45 transform translate-x-1/2"></span>
          </span>
        </Link>
      </div>
    </section>
  );
}
