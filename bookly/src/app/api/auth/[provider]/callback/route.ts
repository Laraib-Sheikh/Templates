import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { createAccount, findUserByEmail } from "@/lib/server/accounts";
import { createSession } from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";
import { appUrl } from "@/lib/server/mailer";
import { exchangeCode, isProvider, providers } from "@/lib/server/oauth";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/auth/[provider]/callback">) {
  const { provider } = await ctx.params;
  const fail = () => NextResponse.redirect(appUrl("/login?error=oauth_failed"));
  if (!isProvider(provider) || !providers[provider].clientId) return fail();

  const store = await cookies();
  const expected = store.get("oauth_state")?.value;
  store.delete("oauth_state");
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  if (!code || !state || !expected || state !== expected) return fail();

  const token = await exchangeCode(provider, code, appUrl(`/api/auth/${provider}/callback`));
  const profile = token ? await providers[provider].getProfile(token) : null;
  if (!profile) return fail();

  const db = await getDb();
  const linked = await db.one<{ userId: string }>(
    `SELECT user_id AS "userId" FROM oauth_accounts WHERE provider = ? AND provider_user_id = ?`,
    provider,
    profile.id,
  );

  let userId = linked?.userId;
  if (!userId) {
    // The provider verified this email, so it's safe to link it to an existing account.
    userId =
      (await findUserByEmail(profile.email))?.id ??
      (await createAccount({ name: profile.name, email: profile.email, passwordHash: null }));
    await db.run(
      "INSERT INTO oauth_accounts (provider, provider_user_id, user_id) VALUES (?, ?, ?)",
      provider,
      profile.id,
      userId,
    );
  }

  await createSession(userId);
  return NextResponse.redirect(appUrl("/dashboard"));
}
