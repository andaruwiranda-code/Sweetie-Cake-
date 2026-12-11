# Sweetie Cakes v2 — Online Cake Shop

Website toko kue dengan tampilan pastel, katalog produk, pencarian/filter, keranjang, checkout, dashboard admin, pengelolaan produk, stok, dan pengelolaan status pesanan.

## Teknologi
- Next.js 16 + React 19 + TypeScript
- PostgreSQL (Neon / PostgreSQL lain)
- DBeaver untuk mengelola database
- Siap dikembangkan dan dideploy ke Vercel

## 1. Jalankan di VS Code
1. Extract ZIP.
2. Buka folder `sweetie-cakes-v2` di VS Code.
3. Buka Terminal → New Terminal.
4. Install package:

   ```powershell
   npm.cmd install
   ```

5. Buat file `.env.local` di folder utama (sejajar dengan `package.json`) dengan isi dari `.env.example`. Isi `DATABASE_URL`, `ADMIN_PASSWORD`, dan `SESSION_SECRET`.
6. Jalankan website:

   ```powershell
   npm.cmd run dev
   ```

7. Buka http://localhost:3000

Jika PowerShell memblokir `npm`, gunakan `npm.cmd` seperti perintah di atas.

## 2. Siapkan PostgreSQL dan DBeaver
Website menggunakan PostgreSQL. DBeaver adalah aplikasi untuk melihat dan mengelola database; website tersambung langsung ke PostgreSQL menggunakan `DATABASE_URL`.

1. Buat database PostgreSQL (misalnya di Neon).
2. Salin connection string PostgreSQL dari provider database.
3. Di DBeaver, buat koneksi baru → PostgreSQL, lalu masukkan host, database, username, password, dan port dari provider. Aktifkan SSL jika provider mensyaratkannya.
4. Buka koneksi database di DBeaver → SQL Editor.
5. Buka file `database/schema.sql`, salin seluruh isinya ke SQL Editor, lalu Execute.
6. Simpan connection string ke `.env.local`:

   ```env
   DATABASE_URL=postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require
   ADMIN_PASSWORD=ganti-dengan-password-admin-yang-kuat
   SESSION_SECRET=ganti-dengan-random-secret-minimal-32-karakter
   ```

7. Restart server (`Ctrl+C`, lalu `npm.cmd run dev`).
8. Buka http://localhost:3000/api/health. Jika berhasil, hasilnya menunjukkan `"status":"ok"` dan `"database":"connected"`.

**Jangan upload `.env.local` ke GitHub atau membagikan connection string/password.**

## 3. Fitur website
### Pengunjung
- Melihat katalog cake dan foto produk.
- Filter kategori, cari produk, dan urutkan harga/nama.
- Menambah produk ke keranjang dan mengubah jumlah.
- Checkout dengan nama, WhatsApp, alamat, dan metode pembayaran.
- Pesanan dan stok tersimpan ke PostgreSQL.

### Admin
- Klik tombol `Admin` di navbar.
- Login menggunakan `ADMIN_PASSWORD` dari `.env.local`.
- Dashboard ringkasan produk, pesanan, dan penjualan selesai.
- Tambah, edit, dan sembunyikan produk.
- Mengatur harga, kategori, foto, stok, dan status bestseller.
- Melihat pesanan dan memperbarui status pesanan.

## 4. Endpoint API
- `GET /api/health` — cek koneksi database.
- `GET /api/products` — daftar produk.
- `POST /api/products` — tambah produk (admin).
- `PUT /api/products/:id` — edit produk (admin).
- `DELETE /api/products/:id` — sembunyikan produk (admin).
- `POST /api/orders` — checkout / buat pesanan.
- `GET /api/orders` — daftar pesanan (admin).
- `PATCH /api/orders/:id` — ubah status pesanan (admin).

## 5. Deploy ke Vercel
1. Push folder project ke repository GitHub (jangan sertakan `.env.local`).
2. Import repository di Vercel.
3. Tambahkan Environment Variables `DATABASE_URL`, `ADMIN_PASSWORD`, dan `SESSION_SECRET` di Vercel Project Settings.
4. Deploy.
5. Jalankan SQL schema di database PostgreSQL yang sama sebelum menggunakan checkout/admin.

## Catatan
- Tanpa `DATABASE_URL`, katalog akan menampilkan data contoh (preview). Checkout dan perubahan produk membutuhkan database yang aktif.
- Upload foto dari perangkat belum dibuat; versi ini menggunakan pilihan foto yang sudah tersedia di folder `public/images`.
- Integrasi pembayaran otomatis belum dibuat. Metode Transfer/COD/QRIS dicatat sebagai pilihan pembayaran, bukan memproses transaksi.
- Sebelum digunakan untuk transaksi sungguhan, tambahkan validasi operasional, kebijakan privasi, ketentuan pengiriman, dan integrasi payment gateway.
Preview deployment test - Sweetie Cakes