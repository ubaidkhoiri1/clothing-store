# 4. Component Reference

Dokumen ini berisi katalog dan spesifikasi teknis komponen UI yang digunakan di dalam aplikasi **ATELIER STUDIO**.

Seluruh komponen terletak di dalam folder [`src/lib/components/`](file:///C:/clothing-store/src/lib/components).

---

## 🏛️ 1. Komponen Layout ([`src/lib/components/layout/`](file:///C:/clothing-store/src/lib/components/layout))

### `Navbar.svelte`
Header navigasi utama dengan efek *sticky blur*:
* **Fitur:**
  - Navigasi kategori busana (*Men, Women, Outerwear, Accessories*).
  - Tautan pencarian cepat.
  - Ikon keranjang belanja dengan badge reaktif yang menampilkan total item (`cart.totalItemsCount`).
  - Menu drawer responsif untuk perangkat mobile / tablet.

### `AnnouncementBar.svelte`
Bilah pengumuman di bagian paling atas halaman:
* **Fitur:** Menampilkan informasi gratis ongkir di atas $100 dan garansi penukaran/pengembalian 30 hari.

### `Footer.svelte`
Bagian bawah situs dengan estetika editorial mewah:
* **Fitur:**
  - Filosofi dan standar mutu merek.
  - Tautan navigasi kategori dan layanan bantuan pelanggan.
  - Form newsletter interaktif dengan notifikasi toast.
  - Tautan kebijakan hukum dan hak cipta.

---

## 👗 2. Komponen Produk ([`src/lib/components/product/`](file:///C:/clothing-store/src/lib/components/product))

### `ProductCard.svelte`
Kartu produk individual untuk etalase katalog:
* **Props:**
  ```typescript
  interface Props {
    product: Product;
  }
  ```
* **Fitur:**
  - *Image Hover Swap:* Otomatis berganti ke foto kedua saat kursor diarahkan ke gambar.
  - *Quick Size Peek:* Overlay bawah yang menampilkan ukuran yang tersedia saat kursor diarahkan.
  - Label status (*Sold Out*, *New Season*, atau *Sale*).
  - Titik pratinjau warna (*color swatches*).

### `ProductGrid.svelte`
Container grid responsif untuk menampilkan daftar pakaian:
* **Props:**
  ```typescript
  interface Props {
    products: Product[];
    title?: string;
    subtitle?: string;
  }
  ```
* **Breakpoints:** 2 kolom (mobile) → 3 kolom (tablet) → 4 kolom (desktop lebar).
* **Fitur:** Otomatis menampilkan *Empty State* yang elegan dengan tombol reset jika daftar produk kosong.

### `ProductGallery.svelte`
Galeri foto pada Halaman Detail Produk (PDP):
* **Props:**
  ```typescript
  interface Props {
    images: string[];
    title: string;
  }
  ```
* **Fitur:** Daftar thumbnail vertikal di desktop / horizontal di mobile dengan pemilihan foto aktif seketika.

### `VariantSelector.svelte`
Komponen inti pemilihan varian pakaian:
* **Props:**
  ```typescript
  interface Props {
    product: Product;
  }
  ```
* **Fitur:**
  - Pemilih warna berbentuk lingkaran swatch interaktif.
  - Pemilih ukuran berbentuk chips kotak (*XS, S, M, L, XL, XXL*).
  - Indikator stok otomatis (*In Stock*, *Only X remaining*, *Sold Out*).
  - Kontrol kuantitas bertahap (+ / –).
  - Tombol aksi **Add to Bag** yang otomatis membuka *Cart Drawer*.

### `ProductFilters.svelte`
Bilah kontrol filter dan pencarian untuk katalog:
* **Props:**
  ```typescript
  interface Props {
    totalResults: number;
  }
  ```
* **Fitur:** Tab kategori cepat, input pencarian live, filter ukuran chip, dan dropdown opsi pengurutan (*Featured, Newest, Price, Rating*).

---

## 🛒 3. Komponen Keranjang & Notifikasi

### `CartDrawer.svelte` ([`src/lib/components/cart/`](file:///C:/clothing-store/src/lib/components/cart))
Panel slide-over keranjang belanja:
* **Fitur:**
  - Animasi backdrop blur dan transisi geser dari kanan.
  - **Free Shipping Tracker:** Indikator progress bar dinamis menuju batas $100 gratis ongkos kirim.
  - Penyesuaian kuantitas langsung dan tombol hapus item.
  - Rincian kalkulasi harga dan tombol langsung ke `/checkout`.

### `Toast.svelte` ([`src/lib/components/ui/`](file:///C:/clothing-store/src/lib/components/ui))
Notifikasi melayang responsif untuk memberi feedback instan pada pengguna:
* **Fitur:** Mendukung tipe `success`, `error`, dan `info` dengan auto-dismiss berdurasi 3.5–4.5 detik.
