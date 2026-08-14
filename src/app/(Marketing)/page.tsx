import Hero from "@/components/marketing/Hero";
import Navbar from "@/components/marketing/Navbar";
import Pricing from "@/components/marketing/Pricing";
import Testimonials from "@/components/marketing/Testimonials";
import Footer from "@/components/marketing/Footer";
import Features from "@/components/marketing/Features";
import Integrations from "@/components/marketing/Integrations";
import FAQ from "@/components/marketing/FAQ";
import FounderStory from "@/components/marketing/FounderStory";
import ReadyCTA from "@/components/marketing/ReadyCTA";

export default function MarketingPage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0">
        <Hero />
        <Features />
        <Testimonials />
        <FounderStory />
        <Integrations />
        <Pricing />
        <FAQ />
        <ReadyCTA />
      </main>
      <Footer />
    </>
  );
}
