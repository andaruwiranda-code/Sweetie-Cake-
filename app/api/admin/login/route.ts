import { NextRequest, NextResponse } from "next/server";
import { createAdminToken, adminCookieName } from "@/lib/auth";
export async function POST(request: NextRequest) {
  const { password } = await request.json();
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) return NextResponse.json({ error: "Password admin salah." }, { status: 401 });
  try {
    const response = NextResponse.json({ ok: true });
    response.cookies.set(adminCookieName, createAdminToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 8 });
    return response;
  } catch { return NextResponse.json({ error: "SESSION_SECRET belum dikonfigurasi." }, { status: 500 }); }
}
