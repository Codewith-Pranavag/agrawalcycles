import { NextResponse } from "next/server";
import { z } from "zod";
import { authenticate, sign, ADMIN_COOKIE } from "@/lib/server/auth";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  remember: z.boolean().optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid input" }, { status: 400 });
  }
  const user = authenticate(parsed.data.email, parsed.data.password);
  if (!user) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }
  const token = sign(user);
  const res = NextResponse.json({ user });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: parsed.data.remember ? 60 * 60 * 24 * 30 : 60 * 60 * 8,
  });
  return res;
}
