import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET() {
  if (!sql) return NextResponse.json({ status: "not_configured", database: "PostgreSQL", message: "Isi DATABASE_URL di .env.local" }, { status: 503 });
  try {
    await sql`SELECT 1`;
    const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM products`;
    return NextResponse.json({ status: "ok", database: "connected", products: count });
  } catch {
    return NextResponse.json({ status: "error", database: "disconnected" }, { status: 500 });
  }
}
