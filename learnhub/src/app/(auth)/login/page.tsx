import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm, SocialButtons } from "@/components/auth-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-2 mb-8 text-sm text-muted-foreground">
        Don’t have an account?{" "}
        <Link href="/signup" className="font-medium text-brand hover:underline">
          Sign up
        </Link>
      </p>
      <SocialButtons />
      <AuthForm mode="login" />
    </>
  );
}
