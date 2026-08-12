# 1. Architecture & Design Principles

Dokumen ini menjelaskan arsitektur tingkat tinggi dan prinsip desain aplikasi e-commerce fashion **ATELIER STUDIO**.

---

## 🏛️ Arsitektur Tingkat Tinggi (High-Level Overview)

Aplikasi dibangun dengan pemisahan tegas antara logika klien (*client-side UI & reactivity*) dan otoritas bisnis server (*server-side authoritative logic*):

```text
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT BROWSER                           │
│  ┌─────────────────────────┐   ┌─────────────────────────┐  │
│  │   Svelte 5 UI Layer     │   │   Svelte 5 Runes State  │  │
│  │  - Responsive Storefront│   │  - cart.svelte.ts       │  │
│  │  - Dynamic PDP & Gallery│   │  - toast.svelte.ts      │  │
│  │  - Cart Drawer / Modal  │   │  - LocalStorage Sync    │  │
│  └────────────┬────────────┘   └────────────┬────────────┘  │
└───────────────┼─────────────────────────────┼───────────────┘
                │ Form Action / HTTP SSR      │
                ▼                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    SVELTEKIT SERVER                         │
│  ┌─────────────────────────┐   ┌─────────────────────────┐  │
│  │     Routes & Actions    │   │     Domain Services     │  │
│  │  - +page.server.ts      │   │  - productService.ts    │  │
│  │  - checkout action      │   │  - orderService.ts      │  │
│  └────────────┬────────────┘   └────────────┬────────────┘  │
│               │                             │               │
│               ▼                             ▼               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │               Authoritative Data Layer                │  │
│  │  - products.data.ts (Catalog & Variant Inventory)     │  │
│  │  - In-Memory Orders Store (Immutable Snapshots)       │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔒 Prinsip Integritas E-Commerce & Keamanan

Sesuai dengan pedoman standar e-commerce di repositori ini, aturan-aturan penting berikut diberlakukan:

### 1. Server-Authoritative Pricing (Otoritas Harga di Server)
* **Klien hanya mengirimkan identifier:** Saat checkout, browser hanya mengirimkan array `{ productId, variantId, quantity }`.
* **Kalkulasi ulang di server:** Server memverifikasi ulang harga dasar produk (`basePrice`) ditambah penyesuaian harga varian (`priceAdjustment`).
* **Klien tidak dipercaya:** Data harga atau subtotal dari browser diabaikan sepenuhnya dalam proses transaksi keuangan.

### 2. Variant-Specific Stock & Inventory Integrity
* Pakaian tidak dihitung sebagai unit tunggal umum, melainkan kombinasi spesifik **Ukuran (Size) + Warna (Color)**.
* Validasi ketersediaan stok dijalankan pada 2 titik:
  1. *Client-side:* Feedback instan sebelum dimasukkan ke keranjang (*low stock / out of stock badge*).
  2. *Server-side:* Validasi stok dan pengurangan stok secara atomik saat *order creation* di `orderService.createOrder()`.

### 3. Immutable Order Snapshots
* Saat pesanan dibuat, dibuat *snapshot* data historis (Nama produk saat beli, foto thumbnail saat beli, warna, ukuran, dan harga satuan saat transaksi).
* Perubahan harga atau gambar di katalog di masa mendatang **tidak akan mengubah** data historis nota pesanan.

---

## ⚡ Pola Reaktivitas Svelte 5 (Runes Mode)

Aplikasi sepenuhnya mengadopsi standar **Svelte 5 Runes**:

| Rune / Pola | Penggunaan di Proyek Ini |
| :--- | :--- |
| **`$state`** | Menyimpan reaktivitas keranjang belanja (`cart.items`), visibilitas drawer (`isDrawerOpen`), pilihan varian warna/ukuran aktif, dan antrean notifikasi toast. |
| **`$derived`** | Menghitung otomatis properti turunan seperti subtotal keranjang, jumlah item total, varian yang cocok dengan kombinasi warna/ukuran, progress bar free shipping, dsb. |
| **`$props`** | Menerima data props komponen secara type-safe (contoh: `let { product, title }: Props = $props();`). |
| **`$effect`** | Menangani side-effect seperti pemilihan otomatis ukuran pertama yang *in-stock* saat warna pakaian diubah. |
| **`{@render children()}`** | Menggantikan `<slot />` lama untuk perenderan komponen anak di [+layout.svelte](file:///C:/clothing-store/src/routes/+layout.svelte). |

---

## 🎨 Filosofi Desain (Aesthetics & Tokens)

Desain menerapkan gaya **Minimalist Luxury Editorial**:
- **Palet Warna:** Warm off-white (`#fafaf9`), charcoal dark (`#18181b`), dan aksen abu-abu netral terkalibrasi.
- **Tipografi:** Kombinasi *Instrument Serif* (untuk judul editorial yang anggun) dan *Plus Jakarta Sans* (untuk teks fungsional dan legibilitas tinggi).
- **Mikro-interaksi:** Transisi pergantian foto halus saat kursor diarahkan ke kartu produk (*hover swap*), quick size peek, dan drawer slide-over yang mulus.
- **Aksesibilitas:** Elemen semantik murni (`<button>`, `<header>`, `<nav>`, `<main>`, `<dialog>`, `<table>`), label ARIA yang deskriptif, dan fokus keyboard yang jelas.
