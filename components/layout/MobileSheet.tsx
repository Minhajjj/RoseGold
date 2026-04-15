"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/bridal", label: "Bridal" },
  { path: "/gallery", label: "Gallery" },
  { path: "/contact", label: "Contact" },
];

export default function MobileSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const menuVariants: any = {
    closed: { x: "100%", transition: { type: "tween", duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
    open: { x: 0, transition: { type: "tween", duration: 0.5, ease: [0.76, 0, 0.24, 1], staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants: any = {
    closed: { opacity: 0, y: 40 },
    open: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } },
  };

  return (
    <>
      <div className="md:hidden flex items-center justify-between px-6 py-4 border-b border-[var(--color-sand)] bg-[var(--color-cream)] sticky top-0 z-40">
        <Link href="/" className="font-heading text-2xl text-[var(--color-burgundy)]">
          Rose Gold
        </Link>
        <button onClick={() => setIsOpen(true)} className="p-2 text-[var(--color-mocha)]">
          <RiMenu3Line className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 bg-[var(--color-burgundy)] z-50 flex flex-col pt-6 pb-12 px-8"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="font-heading text-2xl text-[var(--color-cream)]">Menu</span>
              <button onClick={() => setIsOpen(false)} className="p-2 text-[var(--color-cream)]">
                <RiCloseLine className="w-8 h-8" />
              </button>
            </div>

            <div className="flex flex-col gap-6 flex-1 justify-center">
              {navLinks.map((link) => (
                <motion.div key={link.path} variants={itemVariants}>
                  <Link 
                    href={link.path}
                    className="font-heading text-5xl text-[var(--color-cream)] hover:text-[var(--color-rose)] transition-colors block"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div variants={itemVariants} className="mt-auto">
              <Link href="/contact" className="inline-block bg-[var(--color-rose)] text-[var(--color-cream)] font-body uppercase tracking-widest text-[11px] px-8 py-4 rounded-full">
                Book Consultation
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
