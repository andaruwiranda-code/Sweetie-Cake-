import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function GET(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Login admin diperlukan." }, { status: 401 });
  if (!sql) return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 });
  try {
    const orders = await sql`SELECT o.id, o.order_code, o.customer_name, o.phone, o.address, o.total, o.status, o.payment_method, o.created_at, COALESCE(json_agg(json_build_object('product_name', oi.product_name, 'quantity', oi.quantity, 'unit_price', oi.unit_price)) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items FROM orders o LEFT JOIN order_items oi ON oi.order_id=o.id GROUP BY o.id ORDER BY o.created_at DESC LIMIT 100`;
    return NextResponse.json({ orders });
  } catch (e) { console.error(e); return NextResponse.json({ error: "Pesanan gagal dimuat." }, { status: 500 }); }
}
export async function POST(request: NextRequest) {
  if (!sql) return NextResponse.json({ error: "Database belum dikonfigurasi. Checkout aktif setelah database disambungkan." }, { status: 503 });
  const body = await request.json();
  if (!body.customer_name?.trim() || !body.phone?.trim() || !body.address?.trim() || !Array.isArray(body.items) || !body.items.length) return NextResponse.json({ error: "Lengkapi data pembeli dan keranjang." }, { status: 400 });
  try {
    const order = await sql.begin(async tx => {
      const [created] = await tx`INSERT INTO orders (order_code, customer_name, phone, address, total, status, payment_method) VALUES (${`SC-${Date.now().toString().slice(-8)}`}, ${body.customer_name.trim()}, ${body.phone.trim()}, ${body.address.trim()}, 0, 'Menunggu Konfirmasi', ${body.payment_method || 'Transfer'}) RETURNING id, order_code`;
      let total = 0;
      for (const item of body.items) {
        const [product] = await tx`SELECT id, name, price, stock FROM products WHERE id=${Number(item.id)} AND is_active=true FOR UPDATE`;
        if (!product || Number(product.stock) < Number(item.quantity) || Number(item.quantity) < 1) throw new Error(`Stok ${product?.name || 'produk'} tidak mencukupi.`);
        const line = Number(product.price) * Number(item.quantity); total += line;
        await tx`INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, subtotal) VALUES (${created.id}, ${product.id}, ${product.name}, ${Number(item.quantity)}, ${product.price}, ${line})`;
        await tx`UPDATE products SET stock=stock-${Number(item.quantity)}, updated_at=NOW() WHERE id=${product.id}`;
      }
      await tx`UPDATE orders SET total=${total} WHERE id=${created.id}`;
      return { ...created, total };
    });
    return NextResponse.json({ order }, { status: 201 });
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : "Checkout gagal." }, { status: 400 }); }
}
