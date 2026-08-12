# ATELIER STUDIO — Documentation Index

Selamat datang di dokumentasi resmi arsitektur dan teknis aplikasi **ATELIER STUDIO (Online Clothing Store)**.

Aplikasi ini dibangun menggunakan stack modern:
- **Framework:** SvelteKit 2.x dengan Svelte 5 (Runes Mode)
- **Bahasa:** TypeScript (Strict Type Safety)
- **Styling:** Custom Editorial Design System (Vanilla CSS Tokens)
- **Bundler:** Vite 8.x
- **Kepatuhan Bisnis:** Server-Authoritative Pricing, Stock Deductions, and Immutable Order Snapshots.

---

## 📚 Daftar Dokumentasi

| Dokumen | Deskripsi |
| :--- | :--- |
| [**1. Architecture & Design Principles**](./ARCHITECTURE.md) | Arsitektur menyeluruh sistem, 4-layer agent pattern, state management Svelte 5 Runes, dan aturan keamanan e-commerce. |
| [**2. Data Models & Domain Schema**](./DATA_MODELS.md) | Penjelasan struktur data TypeScript (`Product`, `ProductVariant`, `CartItem`, `Order`, `CustomerInfo`) dan relasi varian size/color. |
| [**3. Routing & Server Actions**](./ROUTES_AND_API.md) | Penjelasan alur halaman (SSR `PageServerLoad`), Form Actions (`checkout`), dan parameter filter katalog. |
| [**4. Component Reference**](./COMPONENTS.md) | Panduan lengkap komponen antarmuka (Layout, Product, Cart, UI) beserta props dan perilakunya. |
| [**5. Development & Extension Guide**](./DEVELOPMENT_GUIDE.md) | Panduan menjalankan server lokal, menjalankan type checking, dan langkah integrasi ke database/payment gateway nyata. |

---

## ⚡ Quick Start

```bash
# 1. Jalankan development server
npm run dev

# 2. Buka di browser
# http://localhost:5173

# 3. Jalankan type checking & validasi Svelte
npm run check

# 4. Bangun versi produksi
npm run build
```
