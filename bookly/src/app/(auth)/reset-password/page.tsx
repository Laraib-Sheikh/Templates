import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { FormSkeleton } from "../auth-extras";

export const metadata: Metadata = { title: "Choose a new password" };

export default function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">Choose a new password</h1>
      <p className="mt-2 mb-8 text-sm text-muted-foreground">
        You’ll be signed out on other devices once it’s changed.
      </p>
      <Suspense fallback={<FormSkeleton />}>
        <ResetBody searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ResetBody({ searchParams }: { searchParams: PageProps<"/reset-password">["searchParams"] }) {
  const { token } = await searchParams;
  if (typeof token !== "string" || !token) {
    return (
      <p className="rounded-lg border border-border bg-muted/50 p-4 text-sm">
        This link is missing its reset code.{" "}
        <Link href="/forgot-password" className="font-medium text-brand hover:underline">
          Request a new link
        </Link>
      </p>
    );
  }
  return <AuthForm mode="reset" token={token} />;
}
