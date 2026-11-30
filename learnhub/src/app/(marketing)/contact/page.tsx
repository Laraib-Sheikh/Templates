import type { Metadata } from "next";
import { Mail, MessageSquare, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with our team.",
};

export default function ContactPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="We'd love to hear from you"
          description="Questions about plans, a custom quote or a partnership? Send us a message and we'll reply within one business day."
        />
        <div className="mx-auto mt-16 grid max-w-5xl gap-10 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-2">
            {[
              { icon: Mail, title: "Email", body: siteConfig.supportEmail },
              { icon: MessageSquare, title: "Live chat", body: "Mon–Fri, 9am–6pm" },
              { icon: MapPin, title: "Office", body: "100 Market Street, San Francisco, CA" },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <item.icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
