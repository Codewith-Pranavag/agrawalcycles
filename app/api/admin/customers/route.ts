import { NextResponse } from "next/server";
import { customersRepo } from "@/lib/server/store";
import { guard } from "@/lib/server/session";

export const runtime = "nodejs";

export async function GET() {
  const { error } = await guard("customers:view");
  if (error) return error;
  return NextResponse.json({ customers: customersRepo.list() });
}
