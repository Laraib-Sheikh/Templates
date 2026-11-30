import { process } from "@/config/site";
import { Card, Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/effects";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="03"
          label="Process"
          title="From repository to worldwide in minutes."
          description="Four steps. Most of them happen without you."
        />

        <ol className="relative mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <Reveal as="li" key={s.step} delay={i * 100}>
              <Card className="group flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-full border border-line font-mono text-sm text-dim transition-colors group-hover:border-neon group-hover:text-neon">
                    {i + 1}
                  </span>
                  <span className="font-mono text-xs text-faint uppercase">Step {i + 1}/4</span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{s.step}</h3>
                <p className="mt-3 flex-1 text-sm text-dim">{s.body}</p>
                <div className="mt-8 flex items-baseline gap-2 border-t border-line pt-5">
                  <span className="text-3xl font-semibold text-neon">{s.time}</span>
                  <span className="text-xs text-dim">average</span>
                </div>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
