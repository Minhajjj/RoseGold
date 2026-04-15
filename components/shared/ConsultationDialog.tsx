"use client";

import { ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function ConsultationDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger className="w-full h-full text-left font-inherit outline-none border-none bg-transparent p-0 m-0 cursor-pointer block">
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-[var(--color-cream)] border-[var(--color-sand)] p-0 overflow-hidden shadow-2xl rounded-none">
        <DialogTitle className="sr-only">Book a Consultation</DialogTitle>
        <DialogDescription className="sr-only">Fill out the form to request a consultation with our beauty experts.</DialogDescription>
        
        <div className="flex flex-col md:flex-row h-[500px]">
          {/* Left Visual Area */}
          <div className="hidden md:flex w-1/3 bg-[var(--color-burgundy)] items-center justify-center relative p-8">
            <div className="font-script text-6xl text-[var(--color-cream)] opacity-30 transform -rotate-90 origin-center absolute decoration-none select-none">
              Rose Gold
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-mocha)] to-transparent opacity-40 mix-blend-multiply" />
          </div>

          {/* Form Area */}
          <div className="flex-1 p-10 flex flex-col justify-center bg-[var(--color-cream)]">
            <h2 className="font-heading text-4xl text-[var(--color-mocha)] mb-2">Book Consultation</h2>
            <p className="font-body text-[13px] text-[var(--color-mocha)] opacity-70 mb-8">Request an appointment and our concierge will contact you to confirm.</p>
            
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="floating-label-group">
                <input type="text" id="name" placeholder=" " className="floating-input text-[var(--color-mocha)] placeholder:text-transparent" required />
                <label htmlFor="name" className="floating-label">Full Name</label>
              </div>

              <div className="floating-label-group">
                <input type="tel" id="mobile" placeholder=" " className="floating-input text-[var(--color-mocha)] placeholder:text-transparent" required />
                <label htmlFor="mobile" className="floating-label">Phone Number</label>
              </div>

              <div className="floating-label-group">
                <select id="service" className="floating-input text-[var(--color-mocha)] bg-transparent">
                  <option value="">Select Service Interest</option>
                  <option value="bridal">Premium Bridal</option>
                  <option value="hair">Hair & Styling</option>
                  <option value="makeup">Party Makeup</option>
                  <option value="other">General Inquiry</option>
                </select>
              </div>

              <button type="submit" className="mt-4 bg-[var(--color-rose)] text-[var(--color-cream)] font-body uppercase tracking-widest text-[11px] px-8 py-4 rounded-full hover:bg-[var(--color-mocha)] transition-colors w-full">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
