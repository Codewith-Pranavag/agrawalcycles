import { NextResponse } from "next/server";
import { ordersRepo, type AdminOrder } from "@/lib/server/store";
import { guard } from "@/lib/server/session";

export const runtime = "nodejs";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await guard("orders:edit");
  if (error) return error;
  const { id } = await params;
  const { status } = (await req.json().catch(() => ({}))) as { status?: AdminOrder["status"] };
  if (!status) return NextResponse.json({ message: "status required" }, { status: 400 });
  const order = ordersRepo.update(id, status, session!.name);
  if (!order) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ order });
}
