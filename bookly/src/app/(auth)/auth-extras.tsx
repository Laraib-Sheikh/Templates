import { redirect } from "next/navigation";
import { Sparkles } from "lucide-react";
import { loginAsDemo } from "@/app/actions/auth";
import { siteConfig } from "@/config/site";
import { getCurrentUser } from "@/lib/server/auth";
import { enabledProviders } from "@/lib/server/oauth";
import { SocialButtons } from "@/components/auth-form";
import { Button } from "@/components/ui/button";

const errorMessages: Record<string, string> = {
  oauth_failed: "Sign-in with that provider didn’t complete. Please try again.",
  oauth_unavailable: "That sign-in option isn’t set up yet.",
  demo_unavailable: "The demo account isn’t available.",
};

/** Sends signed-in visitors straight to the dashboard. Render inside <Suspense>. */
export async function RedirectIfSignedIn() {
  if (await getCurrentUser()) redirect("/dashboard");
  return null;
}

export async function OAuthButtons() {
  return <SocialButtons providers={enabledProviders()} />;
}

export function AuthError({ code }: { code?: string }) {
  const message = code ? errorMessages[code] : undefined;
  if (!message) return null;
  return (
    <p className="mb-5 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger" role="alert">
      {message}
    </p>
  );
}

export function DemoLogin() {
  if (!siteConfig.demoAccount) return null;
  return (
    <form action={loginAsDemo} className="mt-6 rounded-xl border border-dashed border-border p-4 text-sm">
      <p className="text-muted-foreground">
        Just looking around? Open the demo salon with a year of sample bookings.
      </p>
      <Button type="submit" variant="secondary" size="sm" className="mt-3">
        <Sparkles className="size-4" aria-hidden="true" /> Explore the demo account
      </Button>
    </form>
  );
}

export function FormSkeleton() {
  return (
    <div className="space-y-5" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 w-20 rounded bg-muted" />
          <div className="h-10 rounded-lg bg-muted" />
        </div>
      ))}
      <div className="h-12 rounded-full bg-muted" />
    </div>
  );
}
