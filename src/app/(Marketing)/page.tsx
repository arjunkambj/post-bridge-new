import Hero from "@/components/marketing/Hero";
import Navbar from "@/components/marketing/Navbar";
import Pricing from "@/components/marketing/Pricing";
import Testimonials from "@/components/marketing/Testimonials";
import Footer from "@/components/marketing/Footer";
import Features from "@/components/marketing/Features";
import Integrations from "@/components/marketing/Integrations";
import FAQ from "@/components/marketing/FAQ";
import FounderStory from "@/components/marketing/FounderStory";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function ReadyCTA() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-muted via-background to-primary/10 shadow-none">
          <CardContent className="flex flex-col items-center px-6 py-14 text-center md:px-16 md:py-20">
            <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] md:text-5xl md:text-balance">
              Ready to get <span className="text-primary">started</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[0.9375rem] leading-7 text-pretty text-muted-foreground md:text-base">
              Join thousands of busy founders who save hours every week with post bridge. Start your free trial today.
            </p>
            <Button size="lg" className="mt-8 rounded-full px-10">
              Try for free
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default function MarketingPage() {
  return (
    <>
      <Navbar />
      <main>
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
