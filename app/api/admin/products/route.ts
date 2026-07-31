import { NextResponse } from "next/server";
import { productsRepo } from "@/lib/server/store";
import { guard } from "@/lib/server/session";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const { error } = await guard("products:view");
  if (error) return error;
  const { searchParams } = new URL(req.url);
  const products = productsRepo.list({
    search: searchParams.get("search") ?? undefined,
    category: searchParams.get("category") ?? undefined,
  });
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const { session, error } = await guard("products:create");
  if (error) return error;
  const data = await req.json().catch(() => ({}));
  const product = productsRepo.create(data, session!.name);
  return NextResponse.json({ product }, { status: 201 });
}
