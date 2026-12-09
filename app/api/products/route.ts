import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
export const dynamic = "force-dynamic";
const demo = [
  { id: 1, name: "Strawberry Shortcake", price: 38000, description: "Sponge cake lembut dengan vanilla cream dan stroberi segar.", image_url: "/images/strawberry-shortcake.jpg", category: "Fruit Cake", stock: 12, is_featured: true },
  { id: 2, name: "Pink Heart Cake", price: 85000, description: "Mini cake berbentuk hati dengan buttercream pink yang manis.", image_url: "/images/pink-heart-cake.jpg", category: "Celebration Cake", stock: 8, is_featured: true },
  { id: 3, name: "Matcha Cream Cake", price: 42000, description: "Perpaduan sponge matcha dan cream yang lembut.", image_url: "/images/matcha-cream-cake.jpg", category: "Slice Cake", stock: 10, is_featured: false },
  { id: 4, name: "Choco Ganache Cake", price: 45000, description: "Chocolate cake dengan ganache glossy dan topping cokelat.", image_url: "/images/choco-ganache-cake.jpg", category: "Chocolate Cake", stock: 9, is_featured: true }
];
export async function GET() {
  if (!sql) return NextResponse.json({ products: demo, demo: true });
  try { const products = await sql`SELECT id, name, price::float AS price, description, image_url, category, stock, is_featured FROM products WHERE is_active = true ORDER BY is_featured DESC, created_at DESC`; return NextResponse.json({ products, demo: false }); }
  catch (e) { console.error(e); return NextResponse.json({ products: demo, demo: true, warning: "Database belum siap; katalog contoh ditampilkan." }); }
}
export async function POST(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Login admin diperlukan." }, { status: 401 });
  if (!sql) return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 });
  try {
    const p = await request.json();
    if (!p.name?.trim() || !p.description?.trim() || !Number(p.price) || Number(p.price) < 1) return NextResponse.json({ error: "Nama, deskripsi, dan harga wajib diisi." }, { status: 400 });
    const [product] = await sql`INSERT INTO products (name, price, description, image_url, category, stock, is_featured) VALUES (${p.name.trim()}, ${Number(p.price)}, ${p.description.trim()}, ${p.image_url || "/images/strawberry-shortcake.jpg"}, ${p.category || "Cake"}, ${Math.max(0, Number(p.stock) || 0)}, ${Boolean(p.is_featured)}) RETURNING id, name, price::float AS price, description, image_url, category, stock, is_featured`;
    return NextResponse.json({ product }, { status: 201 });
  } catch (e) { console.error(e); return NextResponse.json({ error: "Produk gagal disimpan." }, { status: 500 }); }
}
