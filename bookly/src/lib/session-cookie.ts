/** Shared by `src/proxy.ts` (optimistic checks) and the server auth helpers. */
export const SESSION_COOKIE = "bookly_session";
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
