"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { RiPlayFill } from "react-icons/ri";

const categories = ["All", "Bridal", "Hair", "Makeup", "Nails"];

const galleryData = [
  { src: "/images/bridal_package.png", cat: "Bridal", desc: "Signature Barat Look" },
  { src: "/images/beauty_shot.png", cat: "Makeup", desc: "Soft Glam Editorial" },
  { src: "/images/luxury_salon.png", cat: "Hair", desc: "Balayage Transformation" },
  { src: "/images/beauty_shot.png", cat: "Nails", desc: "Minimalist Gel Extension" },
  { src: "/images/bridal_package.png", cat: "Bridal", desc: "Traditional Nikkah Glam" },
  { src: "/images/luxury_salon.png", cat: "Hair", desc: "Sleek Silk Press" },
  { src: "/images/beauty_shot.png", cat: "Makeup", desc: "Dewy Glass Skin Finish" },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<typeof galleryData[0] | null>(null);
  
  const [playingVideo, setPlayingVideo] = useState(-1);

  const filteredData = activeTab === "All" ? galleryData : galleryData.filter(d => d.cat === activeTab);

  const openLightbox = (img: typeof galleryData[0]) => {
    setActiveImage(img);
    setLightboxOpen(true);
  };

  return (
    <div className="w-full flex flex-col bg-[var(--color-cream)] min-h-screen">
      {/* Hero */}
      <section className="w-full h-[280px] bg-[var(--color-sand)] flex flex-col justify-center px-8 md:px-24">
        <div className="max-w-6xl w-full mx-auto flex flex-col items-start justify-center">
          <h1 className="font-heading font-light text-6xl md:text-[80px] text-[var(--color-mocha)]">Our Portfolio</h1>
        </div>
        <div className="max-w-6xl w-full mx-auto h-[1px] bg-[var(--color-rose)] mt-6" />
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto w-full px-6 md:px-12 pt-16">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`font-body uppercase text-[12px] tracking-widest px-8 py-3 rounded-full whitespace-nowrap transition-colors flex-shrink-0 border border-[var(--color-sand)] ${
                activeTab === cat 
                ? "bg-[var(--color-rose)] text-[var(--color-cream)] border-[var(--color-rose)]" 
                : "bg-[var(--color-sand)] text-[var(--color-mocha)] hover:bg-[var(--color-cream)] hover:border-[var(--color-mocha)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="max-w-7xl mx-auto w-full px-6 md:px-12 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredData.map((item, i) => (
            <div 
              key={i} 
              className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-sm bg-[var(--color-sand)]"
              onClick={() => openLightbox(item)}
            >
              <img src={item.src} alt={item.desc} className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-[var(--color-rose)] opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="font-body text-[11px] uppercase tracking-widest text-[var(--color-cream)] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.cat}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Dialog using Shadcn */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0">
          <DialogTitle className="sr-only">Image Lightbox</DialogTitle>
          <DialogDescription className="sr-only">Detailed view of {activeImage?.cat} work</DialogDescription>
          {activeImage && (
            <div className="flex flex-col items-center justify-center relative w-full h-full max-h-[90vh]">
              <img src={activeImage.src} alt={activeImage.desc} className="max-h-[85vh] w-auto object-contain bg-[var(--color-cream)] p-4 shadow-2xl" />
              <div className="mt-4 bg-[var(--color-cream)] text-[var(--color-mocha)] px-8 py-3 rounded-full font-body text-[12px] uppercase tracking-widest shadow-xl">
                {activeImage.desc}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Video Section */}
      <section className="max-w-7xl mx-auto w-full px-6 md:px-12 py-24 border-t border-[var(--color-sand)]">
        <h2 className="font-heading italic text-4xl text-[var(--color-mocha)] mb-12">Action Reels</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((v, i) => (
            <div key={i} className="aspect-[9/16] relative bg-[var(--color-mocha)] overflow-hidden group cursor-pointer border border-[var(--color-sand)]" onClick={() => setPlayingVideo(i)}>
              {playingVideo === i ? (
                // Dummy video element — since we have no real videos, loop an automated placeholder
                <video src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" controls autoPlay className="w-full h-full object-cover" />
              ) : (
                <>
                  <Image src="/images/luxury_salon.png" alt="Video thumbnail" fill className="object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[var(--color-rose)] flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-110 transition-transform duration-300">
                      <RiPlayFill className="w-8 h-8 text-[var(--color-cream)] ml-1" />
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
