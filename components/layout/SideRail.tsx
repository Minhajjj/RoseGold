"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/bridal", label: "Bridal" },
  { path: "/gallery", label: "Gallery" },
  { path: "/contact", label: "Contact" },
];

export default function SideRail() {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    // Determine active index based on pathname
    const activeIndex = navLinks.findIndex(l => l.path === pathname) || 0;
    const activeLink = linksRef.current[activeIndex === -1 ? 0 : activeIndex];
    if (activeLink && dotRef.current) {
      const topPos = activeLink.offsetTop + activeLink.offsetHeight / 2;
      gsap.to(dotRef.current, { y: topPos, duration: 0.5, ease: "power3.out" });
    }
  }, [pathname]);

  const handleHover = (index: number) => {
    const link = linksRef.current[index];
    if (link && dotRef.current) {
      const topPos = link.offsetTop + link.offsetHeight / 2;
      gsap.to(dotRef.current, { y: topPos, duration: 0.3, ease: "power2.out" });
    }
  };

  const handleMouseLeave = () => {
    const activeIndex = navLinks.findIndex(l => l.path === pathname) || 0;
    const link = linksRef.current[activeIndex === -1 ? 0 : activeIndex];
    if (link && dotRef.current) {
      const topPos = link.offsetTop + link.offsetHeight / 2;
      gsap.to(dotRef.current, { y: topPos, duration: 0.5, ease: "power3.out" });
    }
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[60px] bg-[var(--color-cream)] border-r border-[var(--color-sand)] hidden md:flex flex-col items-center justify-between py-8 z-50">
      {/* Rotated Logo */}
      <div className="flex-1 mt-4">
        <Link href="/" className="font-heading text-xl text-[var(--color-burgundy)] -rotate-90 whitespace-nowrap block origin-center transform translate-y-12">
          Rose Gold
        </Link>
      </div>

      {/* Nav Links */}
      <div className="relative flex-1 flex flex-col items-center justify-center gap-16 py-32 w-full" onMouseLeave={handleMouseLeave}>
        {/* The thin tracking line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[1px] bg-[var(--color-sand)]" />
        
        {/* The animated dot */}
        <div 
          ref={dotRef}
          className="absolute left-[30px] -translate-x-[5px] -translate-y-[5px] w-[10px] h-[10px] rounded-full bg-[var(--color-rose)] z-10"
        />

        {navLinks.map((link, i) => (
          <Link 
            key={link.path} 
            href={link.path}
            ref={el => { linksRef.current[i] = el; }}
            onMouseEnter={() => handleHover(i)}
            className={`text-[11px] tracking-widest uppercase font-body transform -rotate-90 whitespace-nowrap hover:text-[var(--color-rose)] transition-colors z-20 bg-[var(--color-cream)] py-4
              ${pathname === link.path ? "text-[var(--color-mocha)] font-medium" : "text-[var(--color-mocha)] opacity-60"}`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* CTA Button */}
      <div className="flex-1 flex items-end mb-8">
        <Link href="/contact" className="transform -rotate-90 whitespace-nowrap px-6 py-2 rounded-full border border-[var(--color-rose)] text-[11px] uppercase tracking-widest text-[var(--color-rose)] hover:bg-[var(--color-rose)] hover:text-[var(--color-cream)] transition-colors origin-center -translate-y-8">
          Book
        </Link>
      </div>
    </aside>
  );
}
