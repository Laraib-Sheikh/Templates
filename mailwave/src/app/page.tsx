import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Automation, Manifesto } from "@/components/sections/automation";
import { Results } from "@/components/sections/results";
import { Integrations } from "@/components/sections/integrations";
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
        <Manifesto />
        <Automation />
        <Results />
        <Integrations />
        <Features />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
