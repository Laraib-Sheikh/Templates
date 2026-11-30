import { LinkButton } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <Logo />
      <p className="mt-10 text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted-foreground">
        Sorry, we couldn’t find the page you’re looking for.
      </p>
      <LinkButton href="/" className="mt-8">
        Back to home
      </LinkButton>
    </main>
  );
}
