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
    <section className="border-b bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Card className="bg-card">
          <CardContent className="flex flex-col items-center gap-6 p-8 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Ready to get started?</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Join thousands of busy founders who save hours every week with post bridge. Start your free trial today.
              </p>
            </div>
            <Button size="lg" className="rounded-full px-8 shrink-0">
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
