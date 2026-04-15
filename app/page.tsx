import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Welcome from "@/components/home/Welcome";
import ServicesScroll from "@/components/home/ServicesScroll";
import FeaturedPackage from "@/components/home/FeaturedPackage";
import Process from "@/components/home/Process";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import Testimonials from "@/components/home/Testimonials";
import InstagramFeed from "@/components/home/InstagramFeed";

export default function Home() {
  return (
    <div className="w-full block">
      <Hero />
      <Marquee />
      <Welcome />
      <ServicesScroll />
      <FeaturedPackage />
      <Process />
      <GalleryTeaser />
      <Testimonials />
      <InstagramFeed />
    </div>
  );
}
