import "server-only";

/**
 * Fixed-window in-memory rate limiter. Good enough for a single server;
 * use Redis/Upstash if you run several instances.
 */
const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  entry.count++;
  if (hits.size > 10_000) {
    for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k);
  }
  return { ok: entry.count <= limit, retryInMin: Math.ceil((entry.resetAt - now) / 60_000) };
}

export function clearRateLimit(key: string) {
  hits.delete(key);
}
