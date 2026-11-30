import { Star } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen flex-1 lg:grid-cols-2">
      <div className="flex flex-col px-4 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
        <main className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>

      <aside className="relative hidden overflow-hidden bg-hero lg:flex lg:flex-col lg:justify-end lg:p-12">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-40 -left-20 size-72 rounded-full bg-white/10 blur-2xl"
        />
        <figure className="relative text-hero-foreground">
          <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="mt-6 font-display text-2xl font-medium leading-snug text-balance">
            “I recorded my course over a weekend and made my first $10,000 within a month. My
            students say the player feels better than the big platforms.”
          </blockquote>
          <figcaption className="mt-6">
            <span className="block font-semibold">Leo Martins</span>
            <span className="block text-sm opacity-80">Creator, React for Designers</span>
          </figcaption>
        </figure>
      </aside>
    </div>
  );
}
