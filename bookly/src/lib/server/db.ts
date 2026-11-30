import "server-only";
import pg from "pg";
import { seedDemoData } from "./seed";

/**
 * PostgreSQL (e.g. Neon, Supabase, RDS or local Postgres) via `pg`.
 * Set DATABASE_URL in `.env.local`. Tables are created on first use and the demo
 * salon is seeded into an empty database (set SEED_DEMO=false to skip).
 *
 * Queries are written with `?` placeholders; they're converted to `$1, $2…` here.
 */

// Return BIGINT/COUNT(*) as numbers instead of strings.
pg.types.setTypeParser(20, (v) => Number(v));

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,              -- always stored lowercase
  password_hash TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS oauth_accounts (
  provider         TEXT NOT NULL,
  provider_user_id TEXT NOT NULL,
  user_id          TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (provider, provider_user_id)
);

CREATE TABLE IF NOT EXISTS sessions (
  id         TEXT PRIMARY KEY,                     -- sha256 of the cookie token
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at BIGINT NOT NULL,                      -- unix ms
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS password_resets (
  id         TEXT PRIMARY KEY,                     -- sha256 of the emailed token
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at BIGINT NOT NULL,
  used_at    BIGINT
);

CREATE TABLE IF NOT EXISTS businesses (
  id             TEXT PRIMARY KEY,
  owner_id       TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  name           TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  address        TEXT NOT NULL DEFAULT '',
  plan           TEXT NOT NULL DEFAULT 'solo',
  billing_cycle  TEXT NOT NULL DEFAULT 'monthly',
  open_hour      INTEGER NOT NULL DEFAULT 9,
  close_hour     INTEGER NOT NULL DEFAULT 18,
  closed_days    TEXT NOT NULL DEFAULT '0',        -- comma list of JS weekdays, 0 = Sunday
  notify_product INTEGER NOT NULL DEFAULT 1,
  notify_billing INTEGER NOT NULL DEFAULT 1,
  notify_weekly  INTEGER NOT NULL DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS staff (
  seq         BIGSERIAL,
  id          TEXT PRIMARY KEY,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT '',
  active      INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS services (
  seq         BIGSERIAL,
  id          TEXT PRIMARY KEY,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  duration    INTEGER NOT NULL,                    -- minutes
  price       DOUBLE PRECISION NOT NULL,
  deposit     DOUBLE PRECISION,
  color       TEXT NOT NULL DEFAULT 'coral',
  active      INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS clients (
  id          TEXT PRIMARY KEY,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,                       -- always stored lowercase
  phone       TEXT NOT NULL DEFAULT '',
  notes       TEXT NOT NULL DEFAULT '',
  created_at  TEXT NOT NULL DEFAULT to_char(now(), 'YYYY-MM-DD'),
  UNIQUE (business_id, email)
);

CREATE TABLE IF NOT EXISTS appointments (
  id           TEXT PRIMARY KEY,
  business_id  TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  client_id    TEXT NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  service_id   TEXT REFERENCES services(id) ON DELETE SET NULL,
  staff_id     TEXT REFERENCES staff(id) ON DELETE SET NULL,
  service_name TEXT NOT NULL,                      -- kept so history survives a deleted service
  date         TEXT NOT NULL,                      -- YYYY-MM-DD, business-local
  start_min    INTEGER NOT NULL,                   -- minutes after midnight
  duration     INTEGER NOT NULL,                   -- minutes
  price        DOUBLE PRECISION NOT NULL,
  deposit      DOUBLE PRECISION,
  status       TEXT NOT NULL DEFAULT 'confirmed',  -- confirmed | checked_in | completed | no_show | cancelled
  source       TEXT NOT NULL DEFAULT 'Booking page',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS appointments_by_date ON appointments (business_id, date);
CREATE INDEX IF NOT EXISTS appointments_by_client ON appointments (client_id);

CREATE TABLE IF NOT EXISTS activity (
  id          BIGSERIAL PRIMARY KEY,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  who         TEXT NOT NULL,
  what        TEXT NOT NULL,
  created_at  BIGINT NOT NULL                      -- unix ms
);

CREATE TABLE IF NOT EXISTS invoices (
  seq         BIGSERIAL,
  id          TEXT PRIMARY KEY,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  date        TEXT NOT NULL,
  description TEXT NOT NULL,
  amount      DOUBLE PRECISION NOT NULL,
  status      TEXT NOT NULL DEFAULT 'Paid'
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id         BIGSERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  message    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
`;

type Param = string | number | null | boolean;

/** Query helpers bound to either the pool or a transaction's client. */
export type Db = {
  all<T>(sql: string, ...params: Param[]): Promise<T[]>;
  one<T>(sql: string, ...params: Param[]): Promise<T | undefined>;
  run(sql: string, ...params: Param[]): Promise<number>; // rows affected
};

function toPg(sql: string) {
  let i = 0;
  return sql.replace(/\?/g, () => `$${++i}`);
}

function bind(q: pg.Pool | pg.PoolClient): Db {
  return {
    async all<T>(sql: string, ...params: Param[]) {
      return (await q.query(toPg(sql), params)).rows as T[];
    },
    async one<T>(sql: string, ...params: Param[]) {
      return (await q.query(toPg(sql), params)).rows[0] as T | undefined;
    },
    async run(sql: string, ...params: Param[]) {
      return (await q.query(toPg(sql), params)).rowCount ?? 0;
    },
  };
}

type GlobalWithDb = typeof globalThis & { __booklyPool?: pg.Pool; __booklyReady?: Promise<void> };

function pool() {
  const g = globalThis as GlobalWithDb;
  if (!g.__booklyPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not set. Add your Postgres connection string to .env.local.");
    }
    g.__booklyPool = new pg.Pool({ connectionString, max: 5, idleTimeoutMillis: 30_000 });
  }
  return g.__booklyPool;
}

/** Creates tables (and the demo data) once per server process. */
function ready() {
  const g = globalThis as GlobalWithDb;
  g.__booklyReady ??= (async () => {
    const p = pool();
    await p.query(SCHEMA);
    const row = await bind(p).one<{ n: number }>("SELECT COUNT(*) AS n FROM users");
    if (row?.n === 0 && process.env.SEED_DEMO !== "false") {
      await runTransaction((db) => seedDemoData(db));
    }
  })().catch((err) => {
    g.__booklyReady = undefined; // retry on the next request
    throw err;
  });
  return g.__booklyReady;
}

/** The shared database handle. Every query helper in `src/lib/server` uses this. */
export async function getDb(): Promise<Db> {
  await ready();
  return bind(pool());
}

/** Runs `fn` in a transaction on one connection; rolls back if it throws. */
export async function transaction<T>(fn: (db: Db) => Promise<T>): Promise<T> {
  await ready();
  return runTransaction(fn);
}

async function runTransaction<T>(fn: (db: Db) => Promise<T>): Promise<T> {
  const client = await pool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(bind(client));
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

/** Serializes concurrent writers for one business inside a transaction (stops double bookings). */
export async function lockBusiness(db: Db, businessId: string) {
  await db.one("SELECT pg_advisory_xact_lock(hashtext(?))", businessId);
}

export function newId(prefix: string) {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
}
