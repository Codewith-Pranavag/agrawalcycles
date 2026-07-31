// Lightweight JWT-style signed session tokens (HMAC-SHA256). Server-only.
import crypto from "crypto";
import type { Role } from "@/lib/rbac";

export const ADMIN_COOKIE = "pw_admin_session";
const SECRET = process.env.ADMIN_JWT_SECRET ?? "pathway-dev-secret-change-me";

export interface Session {
  email: string;
  name: string;
  role: Role;
  iat: number;
}

// Demo admin accounts (in production these live in the DB with hashed passwords).
export const ADMIN_USERS: {
  email: string;
  password: string;
  name: string;
  role: Role;
}[] = [
  { email: "admin@agrawalcycles.com", password: "admin123", name: "Rahul Kaushik", role: "super_admin" },
  { email: "manager@agrawalcycles.com", password: "manager123", name: "Sarah Chen", role: "manager" },
  { email: "sales@agrawalcycles.com", password: "sales123", name: "Diego Ramirez", role: "sales_manager" },
  { email: "viewer@agrawalcycles.com", password: "viewer123", name: "Priya Nair", role: "viewer" },
];

function b64url(input: string) {
  return Buffer.from(input).toString("base64url");
}

export function sign(payload: Omit<Session, "iat">): string {
  const body = b64url(JSON.stringify({ ...payload, iat: Date.now() }));
  const sig = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verify(token: string | undefined): Session | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  if (
    sig.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  ) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString()) as Session;
  } catch {
    return null;
  }
}

export function authenticate(email: string, password: string) {
  const user = ADMIN_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return null;
  return { email: user.email, name: user.name, role: user.role };
}
