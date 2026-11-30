import { ArrowUpRight } from "lucide-react";
import { manifesto, products } from "@/config/site";
import { Card, Container, SectionHeader } from "@/components/ui";
import { Reveal, ScrollText } from "@/components/effects";

export function Manifesto() {
  return (
    <section className="py-28 sm:py-40">
      <Container>
        <ScrollText
          text={manifesto}
          className="max-w-6xl text-3xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl"
        />
      </Container>
    </section>
  );
}

export function Products() {
  const { featured, items } = products;
  return (
    <section id="products" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="01"
          label="Products"
          title="One platform. Every layer of your stack."
          description="Modular products that work beautifully alone and even better together."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          {/* Featured product */}
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <Card className="flex h-full min-h-[28rem] flex-col justify-between p-8 sm:p-10">
              <div className="absolute inset-0 bg-dots opacity-60" aria-hidden="true" />
              <OrbitGraphic />
              <div className="relative">
                <span className="rounded-full border border-neon/40 bg-neon/10 px-3 py-1 font-mono text-xs text-neon uppercase">
                  {featured.tag}
                </span>
              </div>
              <div className="relative">
                <h3 className="text-4xl font-semibold tracking-tight sm:text-5xl">{featured.name}</h3>
                <p className="mt-4 max-w-md text-dim">{featured.body}</p>
                <a
                  href={featured.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-neon hover:underline"
                >
                  Explore {featured.name} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </Reveal>

          {/* Product grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:row-span-2">
            {items.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <Card className="group flex h-full flex-col justify-between gap-10 p-6">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-faint">0{i + 1}</span>
                    <ArrowUpRight
                      className="size-5 text-faint transition-colors group-hover:text-neon"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-3xl font-semibold tracking-tight">
                      {p.metric}
                      <span className="ml-1.5 text-sm font-normal text-dim">{p.unit}</span>
                    </p>
                    <h3 className="mt-4 font-semibold">{p.name}</h3>
                    <p className="mt-1 text-sm text-dim">{p.body}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Animated orbit illustration — pure SVG, no image files needed. */
function OrbitGraphic() {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="pointer-events-none absolute -top-10 -right-16 size-[26rem] opacity-90 sm:-right-6"
    >
      <defs>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--neon)" stopOpacity="0.9" />
          <stop offset="60%" stopColor="var(--neon)" stopOpacity="0.15" />
          <stop offset="100%" stopColor="var(--neon)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="70" fill="url(#core)" />
      <circle cx="200" cy="200" r="22" fill="var(--neon)" />
      {[90, 130, 170].map((r, i) => (
        <g key={r}>
          <circle cx="200" cy="200" r={r} fill="none" stroke="var(--line)" strokeDasharray={i === 1 ? "4 6" : undefined} />
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from={`${i * 120} 200 200`}
              to={`${i * 120 + (i % 2 ? -360 : 360)} 200 200`}
              dur={`${14 + i * 8}s`}
              repeatCount="indefinite"
            />
            <circle cx={200 + r} cy="200" r={5 - i} fill="var(--neon)" />
            <circle cx={200 + r} cy="200" r={12 - i * 2} fill="var(--neon)" opacity="0.15" />
          </g>
        </g>
      ))}
    </svg>
  );
}
