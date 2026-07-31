import { NextResponse } from "next/server";
import { getSession } from "@/lib/server/session";
import { permissionsFor } from "@/lib/rbac";

export const runtime = "nodejs";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ user: null }, { status: 401 });
  return NextResponse.json({
    user: { email: session.email, name: session.name, role: session.role },
    permissions: permissionsFor(session.role),
  });
}
