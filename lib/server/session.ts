import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verify, type Session } from "./auth";
import { hasPermission, type Permission } from "@/lib/rbac";

export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  return verify(store.get(ADMIN_COOKIE)?.value);
}

/** Guard a route handler: returns the session, or a NextResponse error to return. */
export async function guard(permission: Permission) {
  const session = await getSession();
  if (!session) {
    return { session: null, error: NextResponse.json({ message: "Unauthorized" }, { status: 401 }) };
  }
  if (!hasPermission(session.role, permission)) {
    return { session, error: NextResponse.json({ message: "Forbidden" }, { status: 403 }) };
  }
  return { session, error: null as NextResponse | null };
}
