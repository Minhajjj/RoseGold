"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { RiCheckLine } from "react-icons/ri";

const categories = ["Hair", "Skincare", "Makeup", "Nails", "Spa"];

const servicesData: Record<string, {name: string, duration: string, price: string}[]> = {
  Hair: [
    { name: "Signature Blowout", duration: "45 Min", price: "PKR 4,500" },
    { name: "Balayage & Toning", duration: "3+ Hrs", price: "From PKR 18,000" },
    { name: "Keratin Treatment", duration: "2 Hrs", price: "From PKR 25,000" },
    { name: "Precision Restyle", duration: "1 Hr", price: "PKR 8,000" },
  ],
  Skincare: [
    { name: "HydraFacial Elite", duration: "1.5 Hrs", price: "PKR 15,000" },
    { name: "Glow Peels", duration: "45 Min", price: "PKR 12,000" },
  ],
  Makeup: [
    { name: "Signature Party Makeup", duration: "1.5 Hrs", price: "PKR 15,000" },
    { name: "Editorial Glam", duration: "2.5 Hrs", price: "PKR 25,000" },
  ],
  Nails: [
    { name: "Gel Extensions", duration: "1.5 Hrs", price: "PKR 6,500" },
    { name: "Spa Pedicure", duration: "1 Hr", price: "PKR 4,000" },
  ],
  Spa: [
    { name: "Deep Tissue Massage", duration: "1 Hr", price: "PKR 8,500" },
    { name: "Full Body Polish", duration: "1.5 Hrs", price: "PKR 12,000" },
  ]
};

const packages = [
  { tier: "Silver", name: "The Refresh", price: "PKR 15,000", popular: false, items: ["Signature Blowout", "Express Facial", "Classic Manicure"] },
  { tier: "Gold", name: "The Signature", price: "PKR 35,000", popular: true, items: ["Balayage or Keratin", "HydraFacial Elite", "Spa Pedicure", "Gel Polish"] },
  { tier: "Platinum", name: "The Ultimate", price: "PKR 60,000", popular: false, items: ["Full Day Spa Access", "Any Hair Service", "Full Body Polish", "Premium Party Makeup", "Nail Extensions"] },
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState(categories[0]);

  return (
    <div className="w-full flex flex-col bg-[var(--color-cream)] min-h-screen">
      {/* Hero */}
      <section className="w-full h-[280px] bg-[var(--color-sand)] flex flex-col justify-center px-8 md:px-24">
        <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-start md:items-end justify-between">
          <h1 className="font-heading font-light text-6xl md:text-[80px] text-[var(--color-mocha)]">Our Services</h1>
          <p className="font-body text-[15px] font-light text-[var(--color-mocha)] max-w-sm mb-4 md:text-right">
            Curated treatments designed to elevate your natural beauty, performed by our master artisans.
          </p>
        </div>
        <div className="max-w-6xl w-full mx-auto h-[1px] bg-[var(--color-rose)] mt-6" />
      </section>

      {/* Main Content */}
      <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-24 flex flex-col lg:flex-row gap-16">
        {/* Left Col: Services List */}
        <div className="flex-1">
          {/* Pill Tabs */}
          <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`font-body uppercase text-[13px] tracking-widest px-8 py-3 rounded-full whitespace-nowrap transition-colors flex-shrink-0 border border-[var(--color-sand)] ${
                  activeTab === cat 
                  ? "bg-[var(--color-rose)] text-[var(--color-cream)] border-[var(--color-rose)]" 
                  : "bg-[var(--color-sand)] text-[var(--color-mocha)] hover:bg-[var(--color-cream)] hover:border-[var(--color-mocha)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Service List with Stagger Fade In */}
          <div className="flex flex-col border-t border-[var(--color-sand)]">
            <AnimatePresence mode="popLayout">
              {servicesData[activeTab].map((svc, i) => (
                <motion.div
                  key={svc.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group relative border-b border-[var(--color-sand)] py-6 flex flex-col sm:flex-row sm:items-center justify-between overflow-hidden cursor-pointer"
                >
                  {/* Hover Sweep Div */}
                  <div className="absolute inset-0 bg-[var(--color-rose)] opacity-0 group-hover:opacity-10 scale-x-0 group-hover:scale-x-100 transform origin-left transition-all duration-500 ease-out z-0" />
                  
                  {/* Content */}
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 w-full pr-4">
                    <h3 className="font-heading text-[22px] text-[var(--color-mocha)] w-full sm:w-1/2">{svc.name}</h3>
                    <span className="font-body text-[11px] uppercase tracking-widest text-[var(--color-mocha)] opacity-60 w-full sm:w-[20%]">
                      {svc.duration}
                    </span>
                    <span className="font-heading text-[18px] text-[var(--color-gold)] w-full sm:w-[30%] sm:text-right mt-2 sm:mt-0">
                      {svc.price}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Add-Ons Accordion */}
          <div className="mt-24">
            <h3 className="font-heading italic text-3xl text-[var(--color-mocha)] mb-8">Elevate Your Experience</h3>
            <Accordion defaultValue={["addons"]} className="w-full">
              <AccordionItem value="addons" className="border-[var(--color-sand)]">
                <AccordionTrigger className="font-body text-[13px] uppercase tracking-widest text-[var(--color-mocha)] hover:no-underline hover:text-[var(--color-rose)] transition-colors">
                  Available Add-Ons
                </AccordionTrigger>
                <AccordionContent className="pt-4 pb-8 flex flex-col gap-4">
                  {[
                    "Olaplex Bond Building Treatment (+ PKR 5,000)",
                    "Extra Long Hair Surcharge (+ PKR 3,000)",
                    "French Tip Nail Art (+ PKR 2,000)",
                    "Gold LEaf Face Polish (+ PKR 4,500)"
                  ].map((addon, j) => (
                    <label key={j} className="flex items-center gap-4 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input type="checkbox" className="peer w-5 h-5 appearance-none border border-[var(--color-mocha)] rounded-sm checked:bg-[var(--color-rose)] checked:border-[var(--color-rose)] transition-colors cursor-pointer" />
                        <RiCheckLine className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                      </div>
                      <span className="font-body text-[13px] text-[var(--color-mocha)] group-hover:text-[var(--color-rose)] transition-colors">
                        {addon}
                      </span>
                    </label>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Right Col: Packages */}
        <div className="lg:w-[400px] xl:w-[450px] flex flex-col gap-8">
          <h2 className="font-heading text-4xl text-[var(--color-mocha)] mb-2">Curated Packages</h2>
          {packages.map((pkg) => (
            <div 
              key={pkg.tier} 
              className={`bg-[var(--color-cream)] border flex flex-col p-8 rounded-xl relative transition-transform hover:-translate-y-2
                ${pkg.popular ? "border-[var(--color-gold)] border-t-[3px] border-t-[var(--color-rose)] shadow-lg" : "border-[var(--color-sand)]"}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-[var(--color-rose)] text-[var(--color-cream)] font-body text-[10px] uppercase tracking-widest px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <span className="font-body text-[11px] uppercase tracking-widest text-[var(--color-mocha)] opacity-60 mb-2">{pkg.tier}</span>
              <h4 className="font-heading text-3xl text-[var(--color-mocha)] mb-2">{pkg.name}</h4>
              <div className="font-heading text-xl text-[var(--color-gold)] mb-6">{pkg.price}</div>
              
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {pkg.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <RiCheckLine className="w-5 h-5 text-[var(--color-rose)] flex-shrink-0" />
                    <span className="font-body text-[13px] text-[var(--color-mocha)]">{item}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-body uppercase text-[11px] tracking-widest transition-colors ${
                pkg.popular 
                ? "bg-[var(--color-rose)] text-[var(--color-cream)] hover:bg-[var(--color-burgundy)]" 
                : "bg-transparent border border-[var(--color-mocha)] text-[var(--color-mocha)] hover:border-[var(--color-rose)] hover:text-[var(--color-rose)]"
              }`}>
                Select Package
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
