import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: NextRequest, context: Context) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Login admin diperlukan." }, { status: 401 });
  if (!sql) return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 });
  const { id } = await context.params;
  try { const p = await request.json(); const [product] = await sql`UPDATE products SET name=${p.name}, price=${Number(p.price)}, description=${p.description}, image_url=${p.image_url}, category=${p.category}, stock=${Math.max(0, Number(p.stock)||0)}, is_featured=${Boolean(p.is_featured)}, updated_at=NOW() WHERE id=${Number(id)} RETURNING id, name, price::float AS price, description, image_url, category, stock, is_featured`; if (!product) return NextResponse.json({ error: "Produk tidak ditemukan." }, { status: 404 }); return NextResponse.json({ product }); }
  catch (e) { console.error(e); return NextResponse.json({ error: "Produk gagal diperbarui." }, { status: 500 }); }
}
export async function DELETE(request: NextRequest, context: Context) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Login admin diperlukan." }, { status: 401 });
  if (!sql) return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 });
  const { id } = await context.params;
  try { const result = await sql`UPDATE products SET is_active=false, updated_at=NOW() WHERE id=${Number(id)}`; return NextResponse.json({ ok: true, count: result.count }); }
  catch (e) { console.error(e); return NextResponse.json({ error: "Produk gagal dihapus." }, { status: 500 }); }
}
