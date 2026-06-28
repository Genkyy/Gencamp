import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import About from "@/components/About";
import Products from "@/components/Products";
import Packages from "@/components/Packages";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main className="relative bg-background">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <About />
      <Products />
      <Packages />
      <Services />
      <Gallery />
      <Testimonials />
      <FAQ />
      <CTASection />
    </main>
  );
}
