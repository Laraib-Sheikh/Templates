"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <Container
        className={cn(
          "flex h-14 items-center justify-between rounded-full border transition-all duration-300",
          scrolled || open
            ? "border-line bg-bg/75 shadow-lg shadow-black/40 backdrop-blur-xl"
            : "border-transparent",
        )}
      >
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-dim transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={site.cta.href}
          className="hidden h-9 items-center rounded-full bg-neon px-4 text-sm font-semibold text-neon-ink transition-shadow hover:shadow-[0_0_24px_-4px_var(--neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:inline-flex"
        >
          {site.cta.label}
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-10 items-center justify-center rounded-full text-text hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <Container className="mt-2 rounded-3xl border border-line bg-bg/95 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-lg hover:bg-surface-2"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.cta.href}
              onClick={() => setOpen(false)}
              className="mt-3 flex h-12 items-center justify-center rounded-full bg-neon font-semibold text-neon-ink"
            >
              {site.cta.label}
            </a>
          </nav>
        </Container>
      )}
    </header>
  );
}
