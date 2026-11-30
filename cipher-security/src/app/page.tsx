import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { ThreatFeed } from "@/components/sections/threat-feed";
import { Detection, Manifesto } from "@/components/sections/detection";
import { Features } from "@/components/sections/features";
import { Pricing } from "@/components/sections/pricing";
import { Cta, Faq, Footer } from "@/components/sections/closing";

/**
 * Every section is self-contained: reorder, remove or duplicate them freely.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ThreatFeed />
        <Manifesto />
        <Detection />
        <Features />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
