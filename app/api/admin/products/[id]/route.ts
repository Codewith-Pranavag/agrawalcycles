import { NextResponse } from "next/server";
import { productsRepo } from "@/lib/server/store";
import { guard } from "@/lib/server/session";

export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await guard("products:view");
  if (error) return error;
  const { id } = await params;
  const product = productsRepo.get(Number(id));
  if (!product) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await guard("products:edit");
  if (error) return error;
  const { id } = await params;
  const data = await req.json().catch(() => ({}));
  const product = productsRepo.update(Number(id), data, session!.name);
  if (!product) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ product });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await guard("products:delete");
  if (error) return error;
  const { id } = await params;
  const ok = productsRepo.remove(Number(id), session!.name);
  if (!ok) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
