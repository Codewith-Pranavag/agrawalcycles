import { NextResponse } from "next/server";
import { ordersRepo } from "@/lib/server/store";
import { guard } from "@/lib/server/session";

export const runtime = "nodejs";

export async function GET() {
  const { error } = await guard("orders:view");
  if (error) return error;
  return NextResponse.json({ orders: ordersRepo.list() });
}
