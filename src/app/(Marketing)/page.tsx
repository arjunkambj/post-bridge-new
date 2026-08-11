import Hero from "@/components/marketing/Hero";
import Navbar from "@/components/marketing/Navbar";
import Pricing from "@/components/marketing/Pricing";
import Testimonials from "@/components/marketing/Testimonials";
import Footer from "@/components/marketing/Footer";

export default function MarketingPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Navbar />
      <Hero />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}
