import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { randomToken } from "@/lib/server/auth";
import { appUrl } from "@/lib/server/mailer";
import { isProvider, providers } from "@/lib/server/oauth";

/** Starts "Continue with Google/GitHub": redirects to the provider with a CSRF state. */
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/auth/[provider]">) {
  const { provider } = await ctx.params;
  if (!isProvider(provider) || !providers[provider].clientId) {
    return NextResponse.redirect(appUrl("/login?error=oauth_unavailable"));
  }
  const state = randomToken();
  (await cookies()).set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  const p = providers[provider];
  const url = new URL(p.authorizeUrl);
  url.search = new URLSearchParams({
    client_id: p.clientId!,
    redirect_uri: appUrl(`/api/auth/${provider}/callback`),
    response_type: "code",
    scope: p.scope,
    state,
  }).toString();
  return NextResponse.redirect(url);
}
