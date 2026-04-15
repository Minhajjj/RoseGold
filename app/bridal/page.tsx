"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";
import ConsultationDialog from "@/components/shared/ConsultationDialog";

const images = [
  "/images/bridal_package.png",
  "/images/beauty_shot.png",
  "/images/luxury_salon.png",
  "/images/beauty_shot.png",
  "/images/bridal_package.png",
  "/images/beauty_shot.png",
];

export default function BridalPage() {
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Fan out cards animation
      if (cardsContainerRef.current) {
        let mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          gsap.from(cardsRef.current, {
            xPercent: (i) => (1 - i) * 105, // They start gathered in the center
            rotation: (i) => (1 - i) * 8, // Stacked chaotic rotation
            y: 40,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: "top 80%", // Starts animating as it enters viewport
              end: "top 20%", // Fully horizontal by the time section reaches top
              scrub: 1,
              // pin removed to fix "unusual scrolling"
            }
          });
        });
      }

      // Timeline draw
      if (lineRef.current) {
        gsap.fromTo(lineRef.current, 
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-container",
              start: "top 50%",
              end: "bottom 60%",
              scrub: true,
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full flex flex-col bg-[var(--color-cream)] min-h-screen">
      {/* Hero */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
        <Image src="/images/bridal_package.png" alt="Bridal Hero" fill sizes="100vw" className="object-cover object-center grayscale" priority />
        <div className="absolute inset-0 bg-[var(--color-burgundy)] opacity-65 mix-blend-multiply" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="font-script text-[4rem] sm:text-[5rem] md:text-[6rem] text-[var(--color-cream)] leading-none mb-6 max-w-4xl drop-shadow-lg">
            For the Bride Who Deserves Everything
          </h1>
          <p className="font-body text-[12px] uppercase tracking-[0.3em] text-[var(--color-sand)]">
            Complete Bridal Packages · Karachi
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-6xl mx-auto px-8 md:px-16 py-32 flex flex-col md:flex-row gap-16 md:gap-24 items-center">
        <div className="flex-1">
          <p className="font-heading italic font-light text-2xl md:text-[28px] leading-relaxed text-[var(--color-mocha)]">
            "Your wedding day is a masterpiece, and you are its focal point. We blend timeless elegance with modern artistry to create a look that feels authentically, unforgettably you."
          </p>
        </div>
        <div className="flex-1 flex items-start gap-8">
          <div className="w-[1px] h-[100px] bg-[var(--color-rose)] flex-shrink-0 mt-4" />
          <div className="font-script text-4xl md:text-5xl text-[var(--color-rose)] mt-0 text-right pr-6">
            A promise of perfection,<br />tailored to your love story.
          </div>
        </div>
      </section>

      {/* Stacked Horizontal Reveal Cards */}
      <section className="w-full bg-[#fbf8f4] py-32 px-6" ref={cardsContainerRef}>
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="font-heading text-5xl text-[var(--color-mocha)] text-center mb-24">The Bridal Collections</h2>
          
          <div className="relative flex flex-col md:flex-row items-stretch justify-center gap-8 max-w-6xl mx-auto perspective-1000">
            {/* Cards naturally sit in a row on desktop, avoiding height collapse bugs */}
            {[
              { title: "The Nikkah Look", price: "PKR 45,000", color: "bg-[var(--color-cream)]", border: "border-[var(--color-sand)]", z: 30 },
              { title: "The Baraat Signature", price: "PKR 75,000", color: "bg-[#fbf8f4]", border: "border-[var(--color-rose)]", z: 20 },
              { title: "The Walima Glamour", price: "PKR 60,000", color: "bg-white", border: "border-[var(--color-gold)]", z: 10 },
            ].map((pkg, i) => (
              <div 
                key={i}
                ref={el => { cardsRef.current[i] = el; }}
                className={`w-full md:w-1/3 border p-10 flex flex-col shadow-xl transition-all ${pkg.color} ${pkg.border}`}
                style={{ zIndex: pkg.z }}
              >
                <div className="font-body text-[11px] uppercase tracking-widest text-[#B76E79] mb-4">Collection 0{i+1}</div>
                <h3 className="font-heading text-4xl text-[var(--color-mocha)] mb-2">{pkg.title}</h3>
                <div className="font-heading text-2xl text-[var(--color-gold)] mb-8">{pkg.price}</div>
                
                <ul className="flex flex-col gap-4 font-body text-[13px] text-[var(--color-mocha)] mb-12">
                  <li className="flex gap-3"><span>—</span> Advanced Skin Prep & Glow</li>
                  <li className="flex gap-3"><span>—</span> Flawless HD/Airbrush Base</li>
                  <li className="flex gap-3"><span>—</span> Intricate Jewelry Placement</li>
                  <li className="flex gap-3"><span>—</span> Premium Hair Styling & Extensions</li>
                  <li className="flex gap-3"><span>—</span> Dupatta/Veil Setting</li>
                </ul>

                <ConsultationDialog>
                  <div className="mt-auto w-full border border-[var(--color-rose)] py-4 font-body text-[11px] uppercase tracking-widest text-[var(--color-rose)] hover:bg-[var(--color-rose)] hover:text-[var(--color-cream)] transition-colors text-center inline-block cursor-pointer">
                    Reserve Look
                  </div>
                </ConsultationDialog>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline: Countdown Guide */}
      <section className="timeline-container max-w-4xl mx-auto py-32 px-8 w-full relative">
        <h2 className="font-heading text-4xl text-[var(--color-mocha)] text-center mb-24">The Journey to \"I Do\"</h2>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[30%] md:left-[25%] top-0 bottom-0 w-[1px] bg-[var(--color-mocha)] opacity-10" />
          <div ref={lineRef} className="absolute left-[30%] md:left-[25%] top-0 bottom-0 w-[1px] bg-[var(--color-gold)]" />

          {/* Steps */}
          {[
            { phase: "3 Months Before", text: "Initial consultation and hair/skin health assessment. We create a roadmap for your glow." },
            { phase: "1 Month Before", text: "Trial session for hair and makeup. Finalizing the aesthetic and required accessories." },
            { phase: "1 Week Before", text: "Final hair color refinement, gentle skin exfoliation, and pre-bridal spa treatments." },
            { phase: "The Big Day", text: "You relax while our team turns the canvas into a masterwork." }
          ].map((step, i) => (
            <div key={i} className="flex min-h-[120px] relative mb-12 last:mb-0">
              <div className="w-[30%] md:w-[25%] pr-6 text-right pt-1">
                <span className="font-body text-[11px] uppercase tracking-widest text-[var(--color-rose)] font-medium block">
                  {step.phase}
                </span>
              </div>
              
              <div className="absolute left-[30%] md:left-[25%] top-2 w-[5px] h-[5px] rounded-full bg-[var(--color-burgundy)] -translate-x-[2px]" />
              
              <div className="flex-1 pl-8 pb-8">
                <p className="font-body text-[14px] leading-relaxed text-[var(--color-mocha)]">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Past Brides Gallery */}
      <section className="w-full px-4 md:px-8 pb-32">
        <h2 className="font-heading text-3xl text-[var(--color-mocha)] text-center mb-12">The Rose Gold Brides</h2>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 max-w-7xl mx-auto">
          {images.map((src, i) => (
            <div key={i} className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-sm">
              <img src={src} alt={`Real Bride ${i+1}`} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[var(--color-rose)] opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="font-script text-4xl text-[var(--color-cream)]">The Walima Look</span>
                <span className="font-body text-[11px] uppercase tracking-widest text-[var(--color-sand)] mt-2">View Details →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="w-full bg-[var(--color-burgundy)] py-32 flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-heading text-5xl md:text-7xl text-[var(--color-cream)] mb-12 drop-shadow-md">
          Your Dream Look<br />Starts Here
        </h2>
        <ConsultationDialog>
          <div className="bg-[var(--color-cream)] border-[none] text-[var(--color-burgundy)] font-body uppercase tracking-widest text-[12px] px-10 py-5 rounded-full hover:scale-105 hover:bg-[var(--color-gold)] hover:text-[var(--color-cream)] transition-all duration-300 shadow-xl cursor-pointer">
            Book Free Bridal Consultation
          </div>
        </ConsultationDialog>
      </section>
    </div>
  );
}
