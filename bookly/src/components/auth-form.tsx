"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import {
  login,
  requestPasswordReset,
  resetPassword,
  signup,
  type AuthState,
} from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/primitives";

type Mode = "login" | "signup" | "forgot" | "reset";

const actions = { login, signup, forgot: requestPasswordReset, reset: resetPassword };
const submitLabels = {
  login: "Log in",
  signup: "Create account",
  forgot: "Send reset link",
  reset: "Set new password",
};

/**
 * Email + password auth backed by Server Actions in `src/app/actions/auth.ts`.
 * Fields are validated on the server; the form keeps its values when there's an error.
 */
export function AuthForm({ mode, token, next }: { mode: Mode; token?: string; next?: string }) {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(actions[mode], {});
  const errors = state.errors ?? {};
  const values = state.values ?? {};

  if (mode === "forgot" && state.sent) {
    return (
      <div className="rounded-lg border border-border bg-muted/50 p-4 text-sm" role="status">
        If an account exists for that email, we’ve sent a link to reset your password. It expires in
        1 hour.{" "}
        <Link href="/login" className="font-medium text-brand hover:underline">
          Back to log in
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.message && (
        <p className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger" role="alert">
          {state.message}
        </p>
      )}
      {token && <input type="hidden" name="token" value={token} />}
      {next && <input type="hidden" name="next" value={next} />}

      {mode === "signup" && (
        <>
          <Field label="Full name" name="name" autoComplete="name" defaultValue={values.name} error={errors.name} />
          <Field
            label="Business name"
            name="business"
            autoComplete="organization"
            placeholder="Optional, you can change it later"
            defaultValue={values.business}
            error={errors.business}
          />
        </>
      )}
      {mode !== "reset" && (
        <Field
          key={values.email}
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          error={errors.email}
        />
      )}
      {mode !== "forgot" && (
        <Field
          label={mode === "reset" ? "New password" : "Password"}
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          error={errors.password}
          aside={
            mode === "login" ? (
              <Link href="/forgot-password" className="text-sm text-brand hover:underline">
                Forgot password?
              </Link>
            ) : undefined
          }
        />
      )}
      {mode === "reset" && (
        <Field
          label="Confirm new password"
          name="confirm"
          type="password"
          autoComplete="new-password"
          error={errors.confirm}
        />
      )}
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {submitLabels[mode]}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  aside,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  aside?: React.ReactNode;
}) {
  const errorId = `${name}-error`;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={name}>{label}</Label>
        {aside}
      </div>
      <Input
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const providerIcons = {
  google: (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8Z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10l3.7-2.9Z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4Z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
};

/**
 * "Continue with Google / GitHub". Only providers configured in the environment are shown
 * (see `src/lib/server/oauth.ts`); with none configured, nothing renders.
 */
export function SocialButtons({ providers }: { providers: ("google" | "github")[] }) {
  if (providers.length === 0) return null;
  return (
    <>
      <div className={providers.length > 1 ? "grid grid-cols-2 gap-3" : "grid gap-3"}>
        {providers.map((p) => (
          <a
            key={p}
            href={`/api/auth/${p}`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {providerIcons[p]}
            {p === "google" ? "Google" : "GitHub"}
          </a>
        ))}
      </div>
      <div className="relative my-6 text-center text-xs uppercase text-muted-foreground">
        <span className="absolute inset-x-0 top-1/2 h-px bg-border" aria-hidden="true" />
        <span className="relative bg-background px-3">or continue with email</span>
      </div>
    </>
  );
}
