import { Plus } from "lucide-react";
import { faqs, site } from "@/config/site";
import { Container, NeonButton, SectionHeader } from "@/components/ui";
import { Reveal, WaveField } from "@/components/effects";
import { Logo } from "@/components/logo";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader index="07" label="FAQ" title="Questions, answered." />
        <Reveal className="mt-12 lg:ml-[25%]">
          <div className="border-t border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon list-none items-center justify-between gap-6 py-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    className="size-5 shrink-0 text-dim transition-transform group-open:rotate-45 group-open:text-neon"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-2xl pb-6 text-dim">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Cta() {
  return (
    <section id="contact" className="px-3 py-24">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-b from-surface to-bg px-6 py-24 text-center sm:py-32">
        <div className="absolute inset-0 -z-10 opacity-70">
          <WaveField intensity={0.7} />
        </div>
        <Reveal>
          <h2 className="mx-auto max-w-4xl text-5xl leading-[0.95] font-semibold tracking-tighter text-balance sm:text-7xl">
            Your list is <span className="text-neon text-glow">waiting</span> to hear from you.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-dim">
            Import your contacts and send your first campaign today. No credit card needed.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <NeonButton href="#pricing">Start free</NeonButton>
            <NeonButton href={`mailto:${site.email}`} variant="outline">
              Book a demo
            </NeonButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pt-16">
      <Container className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-dim">{site.description}</p>
        </div>
        <nav className="md:col-span-3" aria-label="Footer">
          <h3 className="font-mono text-xs tracking-widest text-faint uppercase">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded text-dim hover:text-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h3 className="font-mono text-xs tracking-widest text-faint uppercase">Follow</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="rounded text-dim hover:text-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="mt-16 overflow-hidden">
        <p
          aria-hidden="true"
          className="text-center text-[22vw] leading-[0.8] font-semibold tracking-tighter text-surface-2 select-none lg:text-[17rem]"
        >
          {site.name.toLowerCase()}
        </p>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-faint sm:flex-row sm:justify-between">
        <p>© {site.name}. All rights reserved.</p>
        <p>
          <a href={`mailto:${site.email}`} className="hover:text-neon">
            {site.email}
          </a>
        </p>
      </Container>
    </footer>
  );
}
