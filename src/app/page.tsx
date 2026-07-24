import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyKuzufix from "@/components/WhyKuzufix";
import StorySection from "@/components/StorySection";
import SystemSection from "@/components/SystemSection";
import GallerySection from "@/components/GallerySection";
import PortalSection from "@/components/PortalSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhyKuzufix />
        <StorySection />
        <SystemSection />
        <GallerySection />
        <PortalSection />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
