import { RiInstagramLine, RiFacebookLine, RiPinterestLine } from "react-icons/ri";

export default function TopStrip() {
  return (
    <div className="h-[36px] bg-[var(--color-cream)] flex items-center justify-between px-6 border-b border-[var(--color-sand)] z-50 relative hidden md:flex">
      <div className="text-[11px] font-body uppercase tracking-widest text-[var(--color-mocha)]">
        +92 300 1234567
      </div>
      <div className="flex gap-4 text-[var(--color-mocha)]">
        <RiInstagramLine className="w-4 h-4 hover:text-[var(--color-rose)] transition-colors cursor-pointer" />
        <RiFacebookLine className="w-4 h-4 hover:text-[var(--color-rose)] transition-colors cursor-pointer" />
        <RiPinterestLine className="w-4 h-4 hover:text-[var(--color-rose)] transition-colors cursor-pointer" />
      </div>
    </div>
  );
}
