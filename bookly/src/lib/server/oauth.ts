import "server-only";

/**
 * Minimal OAuth 2.0 (authorization code) for Google and GitHub, no SDK required.
 * A provider's button only appears when its client ID and secret are set in the environment.
 *
 *   GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET   (redirect URI: <APP_URL>/api/auth/google/callback)
 *   GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET   (redirect URI: <APP_URL>/api/auth/github/callback)
 */

export type OAuthProfile = { id: string; email: string; name: string };

type Provider = {
  authorizeUrl: string;
  tokenUrl: string;
  scope: string;
  clientId?: string;
  clientSecret?: string;
  getProfile: (accessToken: string) => Promise<OAuthProfile | null>;
};

export const providers: Record<"google" | "github", Provider> = {
  google: {
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    scope: "openid email profile",
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    async getProfile(token) {
      const res = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return null;
      const p = (await res.json()) as { sub: string; email?: string; email_verified?: boolean; name?: string };
      if (!p.email || !p.email_verified) return null;
      return { id: p.sub, email: p.email, name: p.name || p.email.split("@")[0] };
    },
  },
  github: {
    authorizeUrl: "https://github.com/login/oauth/authorize",
    tokenUrl: "https://github.com/login/oauth/access_token",
    scope: "read:user user:email",
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    async getProfile(token) {
      const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "User-Agent": "bookly-app" };
      const [userRes, emailsRes] = await Promise.all([
        fetch("https://api.github.com/user", { headers }),
        fetch("https://api.github.com/user/emails", { headers }),
      ]);
      if (!userRes.ok || !emailsRes.ok) return null;
      const user = (await userRes.json()) as { id: number; name?: string; login: string };
      const emails = (await emailsRes.json()) as { email: string; primary: boolean; verified: boolean }[];
      const email = emails.find((e) => e.primary && e.verified) ?? emails.find((e) => e.verified);
      if (!email) return null;
      return { id: String(user.id), email: email.email, name: user.name || user.login };
    },
  },
};

export type ProviderId = keyof typeof providers;

export function isProvider(value: string): value is ProviderId {
  return value in providers;
}

export function enabledProviders(): ProviderId[] {
  return (Object.keys(providers) as ProviderId[]).filter(
    (p) => providers[p].clientId && providers[p].clientSecret,
  );
}

export async function exchangeCode(provider: ProviderId, code: string, redirectUri: string) {
  const p = providers[provider];
  const res = await fetch(p.tokenUrl, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: p.clientId!,
      client_secret: p.clientSecret!,
      code,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}
