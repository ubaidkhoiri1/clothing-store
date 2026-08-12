# 3. Routing & Server Actions

Dokumen ini menjelaskan struktur routing berbasis file di SvelteKit, mekanisme pengambilan data server-side (*SSR Data Loading*), serta penanganan form tindakan (*Form Actions*).

---

## 🗺️ Peta Rute Aplikasi

```text
src/routes/
├── +layout.svelte                   # Global layout (Navbar, Announcement, CartDrawer, Footer)
├── +page.svelte                     # Halaman Beranda (Homepage)
├── +page.server.ts                  # Server load: featured & new arrivals
├── products/
│   ├── +page.svelte                 # Katalog utama dengan filter & sorting
│   ├── +page.server.ts              # Server load: query filtering
│   └── [slug]/
│       ├── +page.svelte             # Halaman Detail Produk (PDP)
│       └── +page.server.ts          # Server load: single product & related items
├── cart/
│   └── +page.svelte                 # Halaman keranjang belanja penuh
├── checkout/
│   ├── +page.svelte                 # Form checkout & tinjauan pesanan
│   └── +page.server.ts              # Form action: verifikasi harga & buat order
└── orders/
    └── [id]/
        ├── +page.svelte             # Halaman bukti transaksi / nota pesanan
        └── +page.server.ts          # Server load: ambil data order by ID
```

---

## 📄 Penjelasan Setiap Rute

### 1. Beranda (`/`)
* **File:** [`src/routes/+page.svelte`](file:///C:/clothing-store/src/routes/+page.svelte) & [`src/routes/+page.server.ts`](file:///C:/clothing-store/src/routes/+page.server.ts)
* **Data yang dimuat (`load`):**
  - `featured`: 4 produk kurasi unggulan (`productService.getFeaturedProducts(4)`).
  - `newArrivals`: 4 produk musim terbaru (`productService.getNewArrivals(4)`).
* **Fitur UI:** Hero editorial banner dengan CTA cepat, 3 capsule showcase (*Men, Women, Outerwear*), pilar kualitas kain (*traceable fibers, single-origin mills*), dan highlight tekstil hoodie loopback terry.

---

### 2. Katalog & Pencarian (`/products`)
* **File:** [`src/routes/products/+page.svelte`](file:///C:/clothing-store/src/routes/products/+page.svelte) & [`src/routes/products/+page.server.ts`](file:///C:/clothing-store/src/routes/products/+page.server.ts)
* **Query Parameters yang didukung:**
  | Parameter | Tipe | Contoh | Keterangan |
  | :--- | :--- | :--- | :--- |
  | `category` | string | `men`, `women`, `outerwear`, `accessories` | Filter kategori pakaian |
  | `size` | string | `S`, `M`, `L`, `XL` | Filter produk dengan stok ukuran tersebut |
  | `color` | string | `Onyx Black`, `Camel Tan` | Filter produk berdasarkan warna |
  | `search` | string | `wool`, `hoodie`, `terry` | Pencarian teks judul, deskripsi, & tag |
  | `sort` | string | `featured`, `newest`, `price-asc`, `price-desc`, `rating` | Urutan tampilan produk |
  | `minPrice` / `maxPrice` | number | `50`, `200` | Filter rentang harga |

---

### 3. Detail Produk (`/products/[slug]`)
* **File:** [`src/routes/products/[slug]/+page.svelte`](file:///C:/clothing-store/src/routes/products/%5Bslug%5D/+page.svelte) & [`src/routes/products/[slug]/+page.server.ts`](file:///C:/clothing-store/src/routes/products/%5Bslug%5D/+page.server.ts)
* **Penanganan Error:** Jika slug tidak ditemukan di database, memicu `error(404, { message: '...' })`.
* **Data yang dimuat (`load`):**
  - `product`: Objek produk lengkap beserta seluruh variannya.
  - `relatedProducts`: 4 pakaian pelengkap dalam kategori yang sama.
* **Fitur UI:**
  - Breadcrumbs dinamis.
  - Galeri foto multi-angle dengan thumbnail interaktif.
  - **Variant Selector:** Seleksi warna & ukuran dengan pengecekan stok langsung.
  - Modal **Size Matrix / Measurement Guide**.
  - Tab informasi (Konstruksi Kain, Petunjuk Perawatan, dan Pengiriman).

---

### 4. Keranjang Belanja (`/cart`)
* **File:** [`src/routes/cart/+page.svelte`](file:///C:/clothing-store/src/routes/cart/+page.svelte)
* **Deskripsi:** Halaman penuh keranjang belanja yang menampilkan tabel rincian pakaian, kontrol penyesuaian kuantitas, penghitungan dinamis ambang batas gratis ongkir ($100), dan tombol navigasi langsung ke checkout.

---

### 5. Form Checkout (`/checkout`)
* **File:** [`src/routes/checkout/+page.svelte`](file:///C:/clothing-store/src/routes/checkout/+page.svelte) & [`src/routes/checkout/+page.server.ts`](file:///C:/clothing-store/src/routes/checkout/+page.server.ts)
* **Form Action (`default`):**
  1. Menerima data `formData` (identitas penerima, alamat pengiriman, metode pembayaran, dan JSON item keranjang).
  2. Memanggil `orderService.createOrder(customer, items, paymentMethod)`.
  3. Server menghitung ulang harga unit yang sah, memverifikasi ketersediaan stok tiap SKU, dan memotong stok.
  4. Jika gagal (misal data kosong atau stok habis), mengembalikan `fail(400, { error: '...', values: { ... } })`.
  5. Jika sukses, server memicu `throw redirect(303, '/orders/' + order.id)`.

---

### 6. Nota & Konfirmasi Pesanan (`/orders/[id]`)
* **File:** [`src/routes/orders/[id]/+page.svelte`](file:///C:/clothing-store/src/routes/orders/%5Bid%5D/+page.svelte) & [`src/routes/orders/[id]/+page.server.ts`](file:///C:/clothing-store/src/routes/orders/%5Bid%5D/+page.server.ts)
* **Data yang dimuat (`load`):**
  - Memanggil `orderService.getOrderById(params.id)`. Jika ID tidak valid, memicu `error(404)`.
* **Fitur UI:**
  - Badge status pesanan (`PAID`).
  - Nomor pesanan unik dan tanggal estimasi tiba.
  - Snapshot permanen item pakaian yang dibeli.
  - Ringkasan alamat pengiriman dan instruksi kurir.
