export default function Marquee() {
  const items = [
    "Bridal Packages",
    "Hair",
    "Skincare",
    "Nail Art",
    "Makeup",
    "Spa",
    "Premium Consultations",
    "Rose Gold Studio",
  ];

  return (
    <div className="w-full h-[44px] bg-[var(--color-sand)] flex items-center overflow-hidden border-y border-[var(--color-mocha)] border-opacity-10">
      <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap min-w-full">
        {/* We output the list twice to ensure seamless scrolling */}
        {[...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="text-[12px] uppercase font-body tracking-widest text-[var(--color-mocha)] px-4">
              {item}
            </span>
            <span className="text-[var(--color-rose)] text-xs">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
