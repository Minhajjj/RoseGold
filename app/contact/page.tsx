"use client";

import { RiMapPinLine, RiPhoneLine, RiTimeLine } from "react-icons/ri";

export default function ContactPage() {
  return (
    <div className="w-full flex flex-col bg-[var(--color-cream)] min-h-screen">
      {/* Hero */}
      <section className="w-full h-[240px] flex items-end pb-12 px-8 md:px-24">
        <div className="max-w-6xl w-full mx-auto">
          <h1 className="font-heading italic font-light text-5xl md:text-7xl text-[var(--color-mocha)]">Let's Connect</h1>
        </div>
      </section>

      {/* Main Content Side-by-Side */}
      <section className="max-w-6xl mx-auto w-full px-6 md:px-12 pb-24 flex flex-col md:flex-row gap-16 lg:gap-24">
        
        {/* Left Form */}
        <div className="flex-1">
          <form className="flex flex-col gap-8" onSubmit={e => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="floating-label-group">
                <input type="text" id="fname" placeholder=" " className="floating-input" required />
                <label htmlFor="fname" className="floating-label">First Name</label>
              </div>
              <div className="floating-label-group">
                <input type="text" id="lname" placeholder=" " className="floating-input" required />
                <label htmlFor="lname" className="floating-label">Last Name</label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="floating-label-group">
                <input type="email" id="email" placeholder=" " className="floating-input" required />
                <label htmlFor="email" className="floating-label">Email Address</label>
              </div>
              <div className="floating-label-group">
                <input type="tel" id="phone" placeholder=" " className="floating-input" required />
                <label htmlFor="phone" className="floating-label">Phone Number</label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="floating-label-group">
                <select id="interest" className="floating-input bg-transparent" required defaultValue="">
                  <option value="" disabled hidden>Interests</option>
                  <option value="bridal">Bridal Consultation</option>
                  <option value="hair">Hair Treatment</option>
                  <option value="spa">Spa & Wellness</option>
                  <option value="other">Other</option>
                </select>
                <label htmlFor="interest" className="floating-label hidden">Service Interest</label>
              </div>
              <div className="floating-label-group">
                <input type="date" id="date" placeholder=" " className="floating-input text-[var(--color-mocha)]" />
                <label htmlFor="date" className="floating-label hidden">Preferred Date</label>
              </div>
            </div>

            <div className="floating-label-group">
              <textarea id="message" placeholder=" " className="floating-input min-h-[100px] resize-none" required />
              <label htmlFor="message" className="floating-label">Your Message</label>
            </div>

            <button type="submit" className="mt-8 border border-[var(--color-mocha)] text-[var(--color-mocha)] hover:bg-[var(--color-mocha)] hover:text-[var(--color-cream)] font-body uppercase tracking-widest text-[11px] px-10 py-5 rounded-full transition-colors w-max self-start">
              Send Message
            </button>
          </form>
        </div>

        {/* Right Info Cards */}
        <div className="md:w-[350px] lg:w-[400px] flex flex-col gap-6">
          <div className="bg-[var(--color-sand)] bg-opacity-30 p-8 flex flex-col items-center text-center border border-[var(--color-sand)]">
            <RiMapPinLine className="w-8 h-8 text-[var(--color-rose)] mb-4" />
            <h4 className="font-heading text-2xl text-[var(--color-mocha)] mb-2">Visit Us</h4>
            <p className="font-body text-[13px] text-[var(--color-mocha)] leading-relaxed">
              123 Luxury Avenue, Block 4,<br />
              Clifton, Karachi, Pakistan
            </p>
          </div>

          <div className="bg-[var(--color-sand)] bg-opacity-30 p-8 flex flex-col items-center text-center border border-[var(--color-sand)]">
            <RiPhoneLine className="w-8 h-8 text-[var(--color-rose)] mb-4" />
            <h4 className="font-heading text-2xl text-[var(--color-mocha)] mb-2">Contact</h4>
            <p className="font-body text-[13px] text-[var(--color-mocha)] leading-relaxed">
              Phone: +92 300 1234567<br />
              WhatsApp: +92 300 1234567
            </p>
          </div>

          <div className="bg-[var(--color-sand)] bg-opacity-30 p-8 flex flex-col items-center text-center border border-[var(--color-sand)]">
            <RiTimeLine className="w-8 h-8 text-[var(--color-rose)] mb-4" />
            <h4 className="font-heading text-2xl text-[var(--color-mocha)] mb-2">Hours</h4>
            <p className="font-body text-[13px] text-[var(--color-mocha)] leading-relaxed">
              Tuesday – Sunday: 10AM – 8PM<br />
              Monday: Closed
            </p>
          </div>
        </div>
      </section>

      {/* Embedded Google Map (Muted style filter applied via container class) */}
      <section className="w-full h-[400px] md:h-[500px] relative border-t border-[var(--color-sand)] filter grayscale contrast-125 sepia-[0.3]">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115858.74202241644!2d66.97346898492027!3d24.843657754407817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1714493393979!5m2!1sen!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
