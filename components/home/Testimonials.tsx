"use client";

import { useState, useRef } from "react";
import { RiStarFill, RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import { AnimatePresence, motion } from "framer-motion";

const testimonials = [
  {
    quote: "They didn't just style my hair; they created an entire experience that made me feel like royalty on my wedding day. The attention to detail is unmatched.",
    name: "Ayesha Malik",
  },
  {
    quote: "A true sanctuary. The space itself calms you down, and the team's artistry transforms you. I wouldn't trust my skin or hair to anyone else.",
    name: "Zainab R.",
  },
  {
    quote: "From the moment you walk in, everything is flawless. The lighting, the aesthetic, and most importantly, the impeccable service. Simply the best.",
    name: "Sarah K.",
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="w-full bg-[#fbf8f4] py-32 px-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative Quote Mark */}
      <div className="font-heading text-[120px] text-[var(--color-rose)] leading-none mb-8 opacity-40 select-none">
        &ldquo;
      </div>

      <div className="max-w-4xl w-full relative min-h-[250px] flex items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          >
            <p className="font-heading italic text-3xl md:text-4xl lg:text-[38px] text-[var(--color-mocha)] leading-relaxed mb-12">
              {testimonials[currentIndex].quote}
            </p>
            <div className="flex flex-col items-center gap-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <RiStarFill key={i} className="w-4 h-4 text-[var(--color-gold)]" />
                ))}
              </div>
              <span className="font-body text-[12px] uppercase tracking-[0.2em] text-[var(--color-mocha)] font-medium">
                {testimonials[currentIndex].name}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 mt-16 z-10">
        <button 
          onClick={prev}
          className="w-12 h-12 rounded-full border border-[var(--color-sand)] flex items-center justify-center text-[var(--color-mocha)] hover:border-[var(--color-rose)] hover:text-[var(--color-rose)] transition-colors"
        >
          <RiArrowLeftSLine className="w-6 h-6" />
        </button>
        <button 
          onClick={next}
          className="w-12 h-12 rounded-full border border-[var(--color-sand)] flex items-center justify-center text-[var(--color-mocha)] hover:border-[var(--color-rose)] hover:text-[var(--color-rose)] transition-colors"
        >
          <RiArrowRightSLine className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
