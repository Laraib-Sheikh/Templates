import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Manifesto, Products } from "@/components/sections/products";
import { Features } from "@/components/sections/features";
import { Process } from "@/components/sections/process";
import { Analytics } from "@/components/sections/analytics";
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
        <Products />
        <Features />
        <Process />
        <Analytics />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
