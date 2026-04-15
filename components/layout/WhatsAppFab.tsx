"use client";

import { RiWhatsappLine } from "react-icons/ri";
import { motion } from "framer-motion";

export default function WhatsAppFab() {
  return (
    <motion.a 
      href="https://wa.me/923001234567"
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className="fixed bottom-6 right-6 w-[56px] h-[56px] bg-[var(--color-burgundy)] rounded-full flex items-center justify-center shadow-lg z-50 cursor-pointer"
    >
      <RiWhatsappLine className="w-7 h-7 text-white" />
    </motion.a>
  );
}
