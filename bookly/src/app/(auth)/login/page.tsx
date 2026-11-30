import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { AuthError, DemoLogin, FormSkeleton, OAuthButtons, RedirectIfSignedIn } from "../auth-extras";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
      <p className="mt-2 mb-8 text-sm text-muted-foreground">
        Don’t have an account?{" "}
        <Link href="/signup" className="font-medium text-brand hover:underline">
          Sign up
        </Link>
      </p>
      <Suspense fallback={<FormSkeleton />}>
        <RedirectIfSignedIn />
        <LoginBody searchParams={searchParams} />
      </Suspense>
      <DemoLogin />
    </>
  );
}

async function LoginBody({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  const error = typeof params.error === "string" ? params.error : undefined;
  return (
    <>
      <AuthError code={error} />
      <OAuthButtons />
      <AuthForm mode="login" next={next} />
    </>
  );
}
