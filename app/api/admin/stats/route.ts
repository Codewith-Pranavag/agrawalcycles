import { NextResponse } from "next/server";
import { getStats } from "@/lib/server/store";
import { guard } from "@/lib/server/session";

export const runtime = "nodejs";

export async function GET() {
  const { error } = await guard("dashboard:view");
  if (error) return error;
  return NextResponse.json(getStats());
}
