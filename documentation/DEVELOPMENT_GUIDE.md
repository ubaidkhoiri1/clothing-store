# 5. Development & Extension Guide

Panduan ini berisi petunjuk operasional pengembangan lokal, pengujian kualitas kode, dan langkah-langkah untuk memperluas sistem ke tahap produksi penuh.

---

## 🛠️ 1. Lingkungan Pengembangan (Local Setup)

### Prasyarat:
- Node.js versi 18.x atau yang lebih baru
- npm, pnpm, atau yarn

### Perintah Penting:

```bash
# Menjalankan server pengembangan lokal dengan Hot Module Replacement (HMR)
npm run dev

# Membuka aplikasi secara otomatis di browser default
npm run dev -- --open

# Menjalankan validasi TypeScript dan diagnosa sintaks Svelte
npm run check

# Menjalankan validasi secara terus-menerus saat pengeditan file
npm run check:watch

# Membangun bundle produksi
npm run build

# Menjalankan server preview lokal untuk memverifikasi build produksi
npm run preview
```

---

## ➕ 2. Menambahkan Produk Baru ke Katalog

Untuk menambahkan artikel pakaian baru ke katalog, buka file [`src/lib/server/db/products.data.ts`](file:///C:/clothing-store/src/lib/server/db/products.data.ts) dan tambahkan objek bertipe `Product`:

```typescript
{
  id: 'prod-009',
  slug: 'cashmere-ribbed-beanie',
  title: 'Cashmere Ribbed Beanie',
  subtitle: '100% Mongolian Cashmere 7-Gauge Knit',
  description: 'Ultra-soft fisherman beanie with clean ribbed turnover...',
  details: [
    '100% Grade-A Mongolian Cashmere',
    'Seamless circular knit construction',
    'One size fits all silhouette'
  ],
  careInstructions: ['Hand wash cold', 'Dry flat in shade'],
  category: 'accessories',
  basePrice: 65,
  images: [
    'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=1000'
  ],
  featured: true,
  isNewArrival: true,
  tags: ['beanie', 'cashmere', 'accessories', 'winter'],
  rating: 4.9,
  reviewsCount: 32,
  variants: [
    { id: 'v-009-blk-os', sku: 'CRB-BLK-OS', size: 'ONE_SIZE', color: 'Charcoal Black', colorHex: '#18181b', stock: 15 },
    { id: 'v-009-oat-os', sku: 'CRB-OAT-OS', size: 'ONE_SIZE', color: 'Oatmeal', colorHex: '#e5e0d8', stock: 20 }
  ]
}
```

---

## 🔌 3. Langkah Integrasi ke Database Nyata (Production Ready)

Saat ini aplikasi menggunakan in-memory dataset di server. Untuk menghubungkan ke database persisten (seperti PostgreSQL, MySQL, atau SQLite):

1. **Gunakan ORM / Query Builder:**
   Pasang Drizzle ORM atau Prisma:
   ```bash
   npm install drizzle-orm pg
   npm install -D drizzle-kit @types/pg
   ```
2. **Definisikan Skema Relasional:**
   - Tabel `products` (id, slug, title, base_price, category, ...)
   - Tabel `product_variants` (id, product_id, sku, size, color, color_hex, stock, price_adjustment)
   - Tabel `orders` (id, status, customer_email, subtotal, shipping_fee, total_amount, created_at)
   - Tabel `order_items` (id, order_id, product_id, variant_id, unit_price, quantity, subtotal)
3. **Perbarui Service Layer:**
   Ganti pemanggilan array di [`src/lib/server/services/productService.ts`](file:///C:/clothing-store/src/lib/server/services/productService.ts) dan [`src/lib/server/services/orderService.ts`](file:///C:/clothing-store/src/lib/server/services/orderService.ts) dengan query database yang menggunakan transaksi SQL (untuk memastikan atomisitas pengurangan stok saat checkout).

---

## 💳 4. Integrasi Payment Gateway (Stripe / Midtrans)

Untuk mengaktifkan pembayaran kartu kredit nyata atau dompet digital:

1. Buat endpoint SvelteKit Server Route `src/routes/api/checkout/session/+server.ts`.
2. Inisialisasi Stripe / Midtrans SDK di server:
   ```typescript
   import Stripe from 'stripe';
   import { env } from '$env/dynamic/private';

   const stripe = new Stripe(env.STRIPE_SECRET_KEY);
   // Buat checkout session dengan snapshot harga dari productService
   ```
3. Tambahkan webhook handler di `src/routes/api/webhooks/payment/+server.ts` untuk memverifikasi signature dan mengubah status pesanan menjadi `PAID` hanya setelah webhook tervalidasi secara kriptografis.

---

## 🎯 5. Standar Mutu Kode (Verification Checklist)

Sebelum mempublikasikan perubahan baru:
- [x] Pastikan tidak ada penggunaan tipe `any` yang tidak perlu.
- [x] Jalankan `npm run check` untuk memastikan `0 errors and 0 warnings`.
- [x] Jalankan `npm run build` untuk memastikan tidak ada kesalahan kompilasi SSR.
- [x] Uji tampilan responsif di viewport mobile (375px), tablet (768px), dan desktop (1280px+).
