import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/primitives";

/** Placeholder legal copy. Replace it with text reviewed by your own lawyer. */
export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: January 1, 2026</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-xl font-semibold">{s.heading}</h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                {s.body.replaceAll("{name}", siteConfig.name)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
