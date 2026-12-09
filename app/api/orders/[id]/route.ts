import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
type Context = { params: Promise<{ id: string }> };
export async function PATCH(request: NextRequest, context: Context) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Login admin diperlukan." }, { status: 401 });
  if (!sql) return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 });
  const { id } = await context.params; const { status } = await request.json();
  const allowed = ["Menunggu Konfirmasi", "Diproses", "Siap Diambil", "Dalam Pengiriman", "Selesai", "Dibatalkan"];
  if (!allowed.includes(status)) return NextResponse.json({ error: "Status pesanan tidak valid." }, { status: 400 });
  try { const [order] = await sql`UPDATE orders SET status=${status}, updated_at=NOW() WHERE id=${Number(id)} RETURNING id, order_code, status`; if (!order) return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 }); return NextResponse.json({ order }); }
  catch { return NextResponse.json({ error: "Status pesanan gagal diperbarui." }, { status: 500 }); }
}
