"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";

const steps = [
  { num: "01", title: "Consultation", desc: "We map out your vision and style preferences." },
  { num: "02", title: "Preparation", desc: "Setting the foundation with premium treatments." },
  { num: "03", title: "Artistry", desc: "Expert styling, makeup, and detailing." },
  { num: "04", title: "The Reveal", desc: "Final touches to perfect your signature look." },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Draw SVG Line
      if (lineRef.current) {
        const length = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });
        
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          }
        });
      }

      // Animate Nodes
      nodesRef.current.forEach((node, idx) => {
        gsap.from(node, {
          opacity: 0,
          scale: 0.5,
          y: 20,
          duration: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
          },
          delay: idx * 0.3
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[var(--color-cream)] py-32 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <h2 className="font-heading italic text-4xl md:text-5xl text-[var(--color-mocha)] text-center mb-24">
          The Rose Gold Process
        </h2>

        {/* Desktop Process Graphic */}
        <div className="relative hidden md:block h-[400px]">
          {/* SVG Line Background */}
          <svg className="absolute w-full h-full top-0 left-0" preserveAspectRatio="none" viewBox="0 0 1000 400">
            {/* The diagonal wave path connecting nodes */}
            <path 
              ref={lineRef}
              d="M 50,200 C 250,50 350,350 500,200 C 650,50 750,350 950,200" 
              fill="none" 
              stroke="var(--color-sand)" 
              strokeWidth="2" 
            />
          </svg>

          {/* Nodes */}
          {steps.map((step, i) => {
            // Hardcoded positions matching the SVG curve for desktop
            const positions = [
              { left: "5%", top: "45%" },
              { left: "30%", top: "65%" }, // dip
              { left: "50%", top: "45%" },
              { left: "80%", top: "65%" }, // dip
            ];

            const isOdd = i % 2 === 0; // 0 and 2
            
            return (
              <div 
                key={step.num}
                ref={el => { nodesRef.current[i] = el; }}
                className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
                style={positions[i]}
              >
                {/* Text Above if odd */}
                {isOdd && (
                  <div className="mb-6 w-[200px] text-center absolute bottom-full">
                    <h3 className="font-heading text-xl text-[var(--color-mocha)] mb-2">{step.title}</h3>
                    <div className="bg-white px-4 py-3 border border-[var(--color-sand)] text-[13px] font-body text-[var(--color-mocha)] shadow-sm">
                      {step.desc}
                    </div>
                  </div>
                )}
                
                {/* Node */}
                <div className="w-12 h-12 rounded-full border-2 border-[var(--color-gold)] flex items-center justify-center bg-[var(--color-cream)] font-heading text-[var(--color-gold)] text-xl z-10 relative">
                  {step.num}
                  {/* Subtle pulsing ring */}
                  <div className="absolute inset-0 rounded-full border border-[var(--color-gold)] animate-ping opacity-20" />
                </div>

                {/* Text Below if even */}
                {!isOdd && (
                  <div className="mt-6 w-[200px] text-center absolute top-full">
                    <h3 className="font-heading text-xl text-[var(--color-mocha)] mb-2">{step.title}</h3>
                    <div className="bg-white px-4 py-3 border border-[var(--color-sand)] text-[13px] font-body text-[var(--color-mocha)] shadow-sm">
                      {step.desc}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Process Vertical */}
        <div className="flex flex-col gap-12 md:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-[var(--color-sand)]" />
          
          {steps.map((step, i) => (
            <div key={step.num} className="flex gap-6 relative z-10">
              <div className="w-12 h-12 rounded-full border-2 border-[var(--color-gold)] flex items-center justify-center bg-[var(--color-cream)] font-heading text-[var(--color-gold)] text-xl flex-shrink-0">
                {step.num}
              </div>
              <div className="pt-2">
                <h3 className="font-heading text-xl text-[var(--color-mocha)] mb-2">{step.title}</h3>
                <p className="font-body text-[13px] text-[var(--color-mocha)] bg-white p-4 border border-[var(--color-sand)] rounded-tr-xl rounded-bl-xl shadow-sm">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
