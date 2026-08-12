# 2. Data Models & Domain Schema

Dokumen ini mendokumentasikan seluruh struktur data dan tipe TypeScript yang digunakan di dalam aplikasi **ATELIER STUDIO**.

File sumber utama terletak di [`src/lib/types/index.ts`](file:///C:/clothing-store/src/lib/types/index.ts).

---

## 👕 1. Entitas Produk & Varian

### `ProductCategory`
Kategori busana yang didukung sistem:
```typescript
export type ProductCategory = 'all' | 'men' | 'women' | 'unisex' | 'outerwear' | 'accessories';
```

### `ClothingSize`
Daftar ukuran standar pakaian:
```typescript
export type ClothingSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'ONE_SIZE';
```

### `ProductVariant`
Merepresentasikan unit varian fisik pakaian (kombinasi warna dan ukuran tertentu):
```typescript
export interface ProductVariant {
  id: string;               // ID unik varian (contoh: "v-001-blk-m")
  sku: string;              // SKU inventaris (contoh: "HOT-BLK-M")
  size: ClothingSize;       // Ukuran pakaian ('S' | 'M' | 'L' | dll.)
  color: string;            // Nama warna yang ditampilkan (contoh: "Onyx Black")
  colorHex: string;         // Kode warna CSS (contoh: "#18181b")
  stock: number;            // Jumlah kuantitas stok yang tersedia
  priceAdjustment?: number; // Penyesuaian harga relatif terhadap basePrice
}
```

### `Product`
Entitas master pakaian di katalog:
```typescript
export interface Product {
  id: string;
  slug: string;                 // URL friendly slug (contoh: "heavyweight-oversized-tee")
  title: string;                // Judul pakaian (contoh: "Heavyweight Oversized Tee")
  subtitle: string;             // Subtitle spesifikasi kain (contoh: "280 GSM Organic Cotton")
  description: string;          // Deskripsi naratif editorial
  details: string[];            // Daftar poin keunggulan dan konstruksi pakaian
  careInstructions: string[];   // Petunjuk pencucian dan perawatan
  category: ProductCategory;
  basePrice: number;            // Harga dasar dalam USD
  compareAtPrice?: number;      // Harga coret sebelum diskon (bila ada)
  images: string[];             // Array URL foto produk
  variants: ProductVariant[];   // Daftar varian yang tersedia untuk produk ini
  featured?: boolean;           // Apakah ditampilkan di kurasi unggulan homepage
  isNewArrival?: boolean;       // Apakah bertanda New Season Arrival
  tags: string[];               // Tag pencarian (contoh: ["oversized", "cotton"])
  rating: number;               // Rating bintang (1.0 - 5.0)
  reviewsCount: number;         // Jumlah ulasan pembeli
}
```

---

## 🛒 2. Entitas Keranjang Belanja (Cart)

### `CartItem` (Payload Minimalis)
Digunakan saat mengirim data dari klien ke server untuk meminimalkan beban payload dan mencegah manipulasi harga:
```typescript
export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}
```

### `CartItemDisplay` (State Klien)
Digunakan di antarmuka klien ([`cart.svelte.ts`](file:///C:/clothing-store/src/lib/state/cart.svelte.ts)) untuk rendering instan sebelum validasi SSR:
```typescript
export interface CartItemDisplay extends CartItem {
  title: string;
  subtitle: string;
  slug: string;
  image: string;
  size: string;
  color: string;
  unitPrice: number;
  maxStock: number;
}
```

---

## 📦 3. Entitas Pesanan (Order & Checkout)

### `CustomerInfo`
Informasi alamat dan identitas penerima pengiriman:
```typescript
export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  notes?: string;
}
```

### `OrderItemSnapshot`
Data permanen item pesanan yang dikunci saat transaksi berhasil:
```typescript
export interface OrderItemSnapshot {
  productId: string;
  variantId: string;
  productTitle: string;
  productSlug: string;
  image: string;
  size: ClothingSize;
  color: string;
  unitPrice: number;        // Harga satuan saat transaksi terjadi
  quantity: number;
  subtotal: number;
}
```

### `Order`
Dokumen transaksi pesanan lengkap:
```typescript
export type OrderStatus = 'PENDING' | 'PAID' | 'PROCESSING' | 'SHIPPED' | 'COMPLETED' | 'CANCELLED';

export interface Order {
  id: string;                 // Format: ORD-{timestamp}-{randomSuffix}
  createdAt: string;          // Format ISO timestamp
  status: OrderStatus;
  customer: CustomerInfo;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingFee: number;        // $0 jika subtotal >= $100, selain itu $12
  discountAmount: number;
  totalAmount: number;        // Subtotal + ShippingFee - Discount
  paymentMethod: string;
  estimatedDelivery: string;  // Tanggal perkiraan tiba (H+4)
}
```

---

## 🔍 4. Parameter Filter Katalog (`ProductFilterParams`)

Digunakan pada fungsi pencarian dan filter di katalog produk:
```typescript
export interface ProductFilterParams {
  category?: ProductCategory;
  size?: ClothingSize;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
}
```
