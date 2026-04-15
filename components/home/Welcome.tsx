"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";

export default function Welcome() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLDivElement>(null);
  const horizontalLineRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading anim
      gsap.from(headingRef.current, {
        opacity: 0,
        x: -30,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });

      // Horizontal line
      gsap.from(horizontalLineRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });

      // Paragraph anim
      gsap.from(paragraphRef.current, {
        opacity: 0,
        x: 30,
        duration: 1,
        ease: "power2.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full py-32 px-8 md:px-24 max-w-7xl mx-auto relative overflow-hidden bg-[var(--color-cream)]">
      {/* Decorative 01 */}
      <div className="absolute top-16 left-8 md:left-16 font-heading text-[120px] text-[var(--color-sand)] opacity-40 select-none leading-none z-0">
        01
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between w-full mt-24">
        {/* Left Side */}
        <div className="w-full md:w-1/2">
          <h2 ref={headingRef} className="font-heading italic font-light text-5xl md:text-[52px] text-[var(--color-mocha)] leading-tight max-w-md">
            A Studio Built<br />for Her
          </h2>
          <div ref={horizontalLineRef} className="w-[120px] h-[1px] bg-[var(--color-rose)] mt-8" />
        </div>

        {/* Right Side - Offset */}
        <div className="w-full md:w-1/2 flex justify-start md:justify-end mt-16 md:mt-32">
          <div ref={paragraphRef} className="flex max-w-[360px]">
            {/* Vertical Accent Line */}
            <div className="w-[2px] h-[80px] bg-[var(--color-rose)] flex-shrink-0 mr-6 mt-2" />
            <p className="font-body text-[15px] font-light leading-relaxed text-[var(--color-mocha)]">
              We believe that beauty is not just about what you see, but how you feel. Our studio is meticulously designed to provide a sanctuary where elegance meets expertise. Step into a world where every detail is considered, and your transformation is treated as an art form.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
