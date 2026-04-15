import Image from "next/image";
import Link from "next/link";
import { RiInstagramLine } from "react-icons/ri";

const feed = [
  "/images/beauty_shot.png",
  "/images/bridal_package.png",
  "/images/luxury_salon.png",
  "/images/beauty_shot.png",
  "/images/luxury_salon.png",
  "/images/beauty_shot.png",
];

export default function InstagramFeed() {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-[var(--color-cream)] pb-24">
      {/* Images Strip */}
      <div className="w-full flex flex-row h-[16vw] md:h-[18vw] overflow-hidden">
        {feed.map((src, i) => (
          <div key={i} className="flex-1 h-full relative group cursor-pointer border-r border-[var(--color-sand)] last:border-r-0">
            <Image
              src={src}
              alt="Instagram Feed Image"
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-[var(--color-rose)] bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <RiInstagramLine className="w-8 h-8 text-[var(--color-cream)] transform scale-50 group-hover:scale-100 transition-transform duration-300" />
            </div>
          </div>
        ))}
      </div>

      {/* Follow Link */}
      <div className="mt-12">
        <Link 
          href="https://instagram.com" 
          target="_blank"
          className="font-body text-[13px] uppercase tracking-widest text-[var(--color-mocha)] hover:text-[var(--color-rose)] transition-colors border-b border-[var(--color-mocha)] hover:border-[var(--color-rose)] pb-1"
        >
          Follow Us @rosegoldstudio
        </Link>
      </div>
    </section>
  );
}
