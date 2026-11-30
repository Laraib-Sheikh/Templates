import "server-only";
import { getDb, newId, transaction } from "./db";
import { createStarterBusiness } from "./seed";

export type UserRow = { id: string; name: string; email: string; password_hash: string | null };

export async function findUserByEmail(email: string) {
  return (await getDb()).one<UserRow>(
    "SELECT id, name, email, password_hash FROM users WHERE email = ?",
    email.trim().toLowerCase(),
  );
}

/** Creates a user plus their business (with starter staff and services). */
export async function createAccount({
  name,
  email,
  passwordHash,
  businessName,
}: {
  name: string;
  email: string;
  passwordHash: string | null;
  businessName?: string;
}) {
  return transaction(async (db) => {
    const id = newId("usr");
    await db.run(
      "INSERT INTO users (id, name, email, password_hash) VALUES (?, ?, ?, ?)",
      id, name, email.trim().toLowerCase(), passwordHash,
    );
    await createStarterBusiness(db, { id, name }, businessName?.trim() || `${name.split(" ")[0]}’s Studio`);
    return id;
  });
}
