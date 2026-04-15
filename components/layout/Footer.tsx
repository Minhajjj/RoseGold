import Link from "next/link";
import { RiInstagramLine, RiFacebookLine, RiPinterestLine, RiSendPlaneLine } from "react-icons/ri";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-burgundy)] text-[var(--color-sand)] pt-16 pb-6 px-8 md:pl-[124px] pr-8 text-sm font-body font-light">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto">
        {/* Col 1 */}
        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-3xl text-[var(--color-cream)]">Rose Gold</h2>
          <p className="tracking-wide">Where Beauty Becomes Unforgettable.</p>
        </div>

        {/* Col 2 */}
        <div className="flex flex-col gap-3">
          <h4 className="uppercase text-[11px] tracking-widest text-[var(--color-gold)] mb-2">Explore</h4>
          <Link href="/" className="hover:text-[var(--color-rose)] transition-colors">Home</Link>
          <Link href="/services" className="hover:text-[var(--color-rose)] transition-colors">Services</Link>
          <Link href="/bridal" className="hover:text-[var(--color-rose)] transition-colors">Bridal</Link>
          <Link href="/gallery" className="hover:text-[var(--color-rose)] transition-colors">Gallery</Link>
        </div>

        {/* Col 3 */}
        <div className="flex flex-col gap-3">
          <h4 className="uppercase text-[11px] tracking-widest text-[var(--color-gold)] mb-2">Services</h4>
          <Link href="/services" className="hover:text-[var(--color-rose)] transition-colors">Hair & Styling</Link>
          <Link href="/services" className="hover:text-[var(--color-rose)] transition-colors">Skincare & Spa</Link>
          <Link href="/services" className="hover:text-[var(--color-rose)] transition-colors">Nail Artistry</Link>
          <Link href="/bridal" className="hover:text-[var(--color-rose)] transition-colors">Bridal Packages</Link>
        </div>

        {/* Col 4 */}
        <div className="flex flex-col gap-3">
          <h4 className="uppercase text-[11px] tracking-widest text-[var(--color-gold)] mb-2">Visit Us</h4>
          <p>123 Luxury Avenue,<br/>Karachi, Pakistan</p>
          <p className="mt-2">Tue - Sun: 10AM - 8PM<br/>Mon: Closed</p>
          <a href="https://wa.me/923001234567" className="underline hover:text-[var(--color-rose)] transition-colors mt-2">
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Newsletter */}
      <div className="max-w-6xl mx-auto mt-16 border-t border-[var(--color-mocha)] pt-8 pb-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="w-full md:w-1/3">
          <h4 className="font-heading italic text-xl text-[var(--color-cream)] mb-2">Join the Inner Circle</h4>
          <div className="flex items-end mt-4">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent border-b border-[var(--color-cream)] pb-2 w-full text-sm outline-none focus:border-[var(--color-gold)] transition-colors placeholder:text-[var(--color-sand)]"
            />
            <button className="p-2 hover:text-[var(--color-gold)] transition-colors">
              <RiSendPlaneLine className="w-5 h-5 text-[var(--color-cream)]" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-[11px] uppercase tracking-widest border-t border-[var(--color-mocha)] pt-6 gap-4">
        <span>© 2026 Rose Gold Studio. All Rights Reserved.</span>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-[var(--color-gold)] transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-[var(--color-gold)] transition-colors">Terms</Link>
        </div>
        <div className="flex gap-4">
          <RiInstagramLine className="w-4 h-4 hover:text-[var(--color-gold)] cursor-pointer transition-colors" />
          <RiFacebookLine className="w-4 h-4 hover:text-[var(--color-gold)] cursor-pointer transition-colors" />
          <RiPinterestLine className="w-4 h-4 hover:text-[var(--color-gold)] cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
}
