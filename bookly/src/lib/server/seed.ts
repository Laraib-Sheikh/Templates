import "server-only";
import { siteConfig } from "@/config/site";
import { addDays, nowMinutes, todayIso, weekdayOf } from "@/lib/dates";
import type { Db } from "./db";
import { hashPassword } from "./password";

/**
 * Demo data, created when the app first connects to an empty database
 * (set SEED_DEMO=false to skip). The demo account's login is `siteConfig.demoAccount`.
 */

function id(prefix: string) {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
}

export function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "studio"
  );
}

export async function uniqueSlug(db: Db, name: string) {
  const base = slugify(name);
  let slug = base;
  for (let i = 2; await db.one("SELECT 1 FROM businesses WHERE slug = ?", slug); i++) {
    slug = `${base}-${i}`;
  }
  return slug;
}

/** Inserts many rows with a few multi-row statements instead of one round trip per row. */
async function insertMany(db: Db, table: string, columns: string[], rows: (string | number | null)[][]) {
  const chunk = Math.floor(60000 / columns.length); // stay under Postgres' 65535 parameter limit
  for (let i = 0; i < rows.length; i += chunk) {
    const part = rows.slice(i, i + chunk);
    const values = part.map(() => `(${columns.map(() => "?").join(", ")})`).join(", ");
    await db.run(`INSERT INTO ${table} (${columns.join(", ")}) VALUES ${values}`, ...part.flat());
  }
}

const starterServices = [
  { name: "Consultation", category: "General", description: "A short first visit to talk through what you need.", duration: 30, price: 0, color: "sky" },
  { name: "Standard appointment", category: "General", description: "Our most popular appointment.", duration: 60, price: 60, color: "coral" },
  { name: "Extended session", category: "General", description: "More time for bigger jobs.", duration: 90, price: 90, color: "teal" },
];

/** Creates a business with one staff member and a few services for a brand-new account. */
export async function createStarterBusiness(db: Db, owner: { id: string; name: string }, businessName: string) {
  const businessId = id("biz");
  await db.run(
    "INSERT INTO businesses (id, owner_id, name, slug, plan) VALUES (?, ?, ?, ?, 'solo')",
    businessId, owner.id, businessName, await uniqueSlug(db, businessName),
  );
  await db.run("INSERT INTO staff (id, business_id, name, role) VALUES (?, ?, ?, 'Owner')", id("stf"), businessId, owner.name);
  await insertMany(
    db,
    "services",
    ["id", "business_id", "name", "category", "description", "duration", "price", "color"],
    starterServices.map((s) => [id("svc"), businessId, s.name, s.category, s.description, s.duration, s.price, s.color]),
  );
  await db.run(
    "INSERT INTO activity (business_id, who, what, created_at) VALUES (?, ?, ?, ?)",
    businessId, owner.name, "created the account. Share your booking link to get your first booking", Date.now(),
  );
  return businessId;
}

/* ─── Demo salon ──────────────────────────────────────────────────── */

/** Small deterministic PRNG so the demo looks the same on every machine. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

const demoServices = [
  { name: "Women’s cut & blow-dry", category: "Cut & style", description: "Consultation, wash, precision cut and a finished blow-dry.", duration: 60, price: 65, color: "coral", weight: 30 },
  { name: "Men’s cut", category: "Cut & style", description: "Scissor or clipper cut with a hot-towel finish.", duration: 30, price: 35, color: "sky", weight: 30 },
  { name: "Balayage", category: "Color", description: "Hand-painted highlights for a soft, natural grow-out.", duration: 180, price: 210, deposit: 50, color: "amber", weight: 8 },
  { name: "Root touch-up", category: "Color", description: "Single-process color on regrowth up to 3 cm.", duration: 90, price: 85, deposit: 20, color: "violet", weight: 14 },
  { name: "Keratin smoothing", category: "Treatments", description: "Frizz-free, glossy results that last up to 12 weeks.", duration: 150, price: 180, deposit: 40, color: "teal", weight: 4 },
  { name: "Scalp ritual", category: "Treatments", description: "Exfoliating scalp massage and mask. Pairs with any cut.", duration: 45, price: 55, color: "teal", weight: 0, active: false },
];

const demoStaff = [
  { name: "Maya Brooks", role: "Owner, senior stylist" },
  { name: "Theo Grant", role: "Colorist" },
  { name: "Ines Moreau", role: "Stylist" },
];

const clientNames = [
  "Ana Silva", "Ben Ortiz", "Chloe Park", "Dana Whitfield", "Eli Novak", "Farah Haddad", "Grace Lin",
  "Hugo Brandt", "Isla Murray", "Jade Moreno", "Kai Turner", "Lena Fischer", "Mo Ahmed", "Nora Kim",
  "Omar Reyes", "Priya Shah", "Quinn Hale", "Rosa Diaz", "Sam Okafor", "Tara Singh", "Uma Patel",
  "Victor Hugo", "Wren Ellis", "Xavi Torres", "Yara Nasser", "Zoe Adler", "Aiden Cho", "Bea Laurent",
  "Cyrus Vega", "Della Ross", "Emil Sato", "Fiona Walsh", "Gus Moretti", "Hana Ito", "Ivan Petrov",
  "June Carter", "Kofi Mensah", "Lila Grant",
];

export async function seedDemoData(db: Db) {
  const demo = siteConfig.demoAccount;
  if (!demo) return;

  const random = rng(42);
  const pick = <T,>(items: T[]) => items[Math.floor(random() * items.length)];

  const userId = id("usr");
  await db.run(
    "INSERT INTO users (id, name, email, password_hash) VALUES (?, ?, ?, ?)",
    userId, demoStaff[0].name, demo.email.toLowerCase(), hashPassword(demo.password),
  );

  const businessId = id("biz");
  await db.run(
    `INSERT INTO businesses (id, owner_id, name, slug, address, plan, open_hour, close_hour, closed_days)
     VALUES (?, ?, 'Luma Hair Studio', ?, '218 Valencia St, San Francisco', 'studio', 8, 19, '0')`,
    businessId, userId, demo.slug,
  );

  const staffIds = demoStaff.map(() => id("stf"));
  await insertMany(db, "staff", ["id", "business_id", "name", "role"], demoStaff.map((s, i) => [staffIds[i], businessId, s.name, s.role]));

  const services = demoServices.map((s) => ({ ...s, id: id("svc") }));
  await insertMany(
    db,
    "services",
    ["id", "business_id", "name", "category", "description", "duration", "price", "deposit", "color", "active"],
    services.map((s) => [s.id, businessId, s.name, s.category, s.description, s.duration, s.price, s.deposit ?? null, s.color, s.active === false ? 0 : 1]),
  );
  const weighted = services.flatMap((s) => Array.from({ length: s.weight }, () => s));

  const clientIds = clientNames.map(() => id("cli"));
  const firstVisit = new Map<string, string>();

  const today = todayIso();
  const now = nowMinutes();
  const yearStart = `${today.slice(0, 4)}-01-01`;
  const end = addDays(today, 21);
  const sources = [
    ...Array(54).fill("Booking page"),
    ...Array(19).fill("Instagram"),
    ...Array(14).fill("Google Business"),
    ...Array(13).fill("Phone & walk-in"),
  ];

  const appointments: (string | number | null)[][] = [];
  for (let date = yearStart; date <= end; date = addDays(date, 1)) {
    if (weekdayOf(date) === 0) continue; // closed Sundays
    const monthIndex = Number(date.slice(5, 7)) - 1;
    const busy = 0.45 + monthIndex * 0.03; // the salon grows through the year
    const daysAgo = Math.round((Date.parse(today) - Date.parse(date)) / 86_400_000);
    // Lapsed clients stop after spring; the newest clients only appear recently.
    let pool = clientIds.slice(0, 30);
    if (daysAgo > 150) pool = clientIds.slice(0, 35);
    if (daysAgo < 25) pool = [...clientIds.slice(0, 30), ...clientIds.slice(35)];

    for (const staffId of staffIds) {
      let t = 8 * 60;
      while (t < 19 * 60) {
        const svc = pick(weighted);
        if (t + svc.duration > 19 * 60) break;
        if (random() < busy) {
          const clientId = pick(pool);
          if (!firstVisit.has(clientId)) firstVisit.set(clientId, date);

          let status = "confirmed";
          const roll = random();
          if (date < today || (date === today && t + svc.duration <= now)) {
            status = roll < 0.02 ? "no_show" : roll < 0.06 ? "cancelled" : "completed";
          } else if (date === today && t <= now) {
            status = "checked_in";
          } else if (roll < 0.03) {
            status = "cancelled";
          }
          appointments.push([
            id("apt"), businessId, clientId, svc.id, staffId, svc.name, date, t, svc.duration,
            svc.price, svc.deposit ?? null, status, pick(sources),
          ]);
          t += svc.duration;
        }
        t += random() < 0.5 ? 30 : 60;
      }
    }
  }

  await insertMany(
    db,
    "clients",
    ["id", "business_id", "name", "email", "phone", "created_at"],
    clientNames.map((name, i) => [
      clientIds[i],
      businessId,
      name,
      `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
      `(415) 555-0${String(100 + i * 2).padStart(3, "0")}`,
      firstVisit.get(clientIds[i]) ?? today,
    ]),
  );
  await insertMany(
    db,
    "appointments",
    ["id", "business_id", "client_id", "service_id", "staff_id", "service_name", "date", "start_min", "duration", "price", "deposit", "status", "source"],
    appointments,
  );

  const minutes = 60_000;
  const activity: [string, string, number][] = [
    ["Kai Turner", "booked Root touch-up", 30 * 60 * minutes],
    ["Grace Lin", "left a 5-star review", 26 * 60 * minutes],
    ["Eli Novak", "rescheduled an appointment", 2 * 60 * minutes],
    ["Isla Murray", "paid a $50 deposit for Balayage", 38 * minutes],
    ["Chloe Park", "booked Women’s cut & blow-dry", 4 * minutes],
  ];
  await insertMany(db, "activity", ["business_id", "who", "what", "created_at"], activity.map(([who, what, ago]) => [businessId, who, what, Date.now() - ago]));

  const month = Number(today.slice(5, 7));
  await insertMany(
    db,
    "invoices",
    ["id", "business_id", "date", "description", "amount", "status"],
    Array.from({ length: month }, (_, i) => {
      const m = String(i + 1).padStart(2, "0");
      return [`INV-${today.slice(2, 4)}${m}${100 + Math.floor(random() * 900)}`, businessId, `${today.slice(0, 4)}-${m}-01`, "Studio plan, monthly", 24, "Paid"];
    }),
  );
}
