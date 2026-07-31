import { NextResponse } from "next/server";
import { couponsRepo } from "@/lib/server/store";
import { guard } from "@/lib/server/session";

export const runtime = "nodejs";

export async function GET() {
  const { error } = await guard("coupons:view");
  if (error) return error;
  return NextResponse.json({ coupons: couponsRepo.list() });
}
