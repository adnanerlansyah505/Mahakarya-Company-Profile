# Asset Sources & Licensing

Dokumen ini mencatat sumber aset visual yang digunakan pada landing page PT Mahakarya Bangunan Nusantara.

> Catatan: sebelum publikasi produksi, pastikan hak pakai/lisensi semua aset telah dikonfirmasi oleh pemilik perusahaan.

## Ringkasan

| Aset hasil pakai | File sumber lokal / asal | Sumber | Lisensi / status | Catatan |
|---|---|---|---|---|
| `public/images/hero/hero-building.webp` | `app/assets/images/hero.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Dioptimasi ke WebP (1600px). Dipakai sebagai visual hero ilustratif. |
| `public/images/about/company-profile.webp` | `app/assets/images/profile.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Dioptimasi ke WebP (1400px). Dipakai sebagai visual about ilustratif. |
| `public/images/services/building-construction.webp` | `app/assets/images/services/building-construction.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Dioptimasi ke WebP (1200px). Label "Foto ilustrasi" ditampilkan di UI. |
| `public/images/services/infrastructure.webp` | `app/assets/images/services/infrastructure.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Dioptimasi ke WebP (1200px). Label "Foto ilustrasi" ditampilkan di UI. |
| `public/images/services/architecture.webp` | `app/assets/images/services/architecture.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Dioptimasi ke WebP (1200px). Label "Foto ilustrasi" ditampilkan di UI. |
| `public/images/services/plumbing-electrical.webp` | Download Unsplash (photo-1621905251189-08b45d6a269e) | Unsplash — https://unsplash.com/photos/1621905251189-08b45d6a269e | Unsplash License (gratis untuk dipakai; cek ketentuan Unsplash terbaru) | Mengganti file lokal `plumbing-electrical.png` (307×184, kualitas rendah/berlabel baked-in). Diunduh dan dioptimasi ke WebP (1200px). |
| `public/images/portfolio/portfolio-1.webp` | `app/assets/images/portfolios/portfolio-1.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Digunakan hanya sebagai **prototipe visual**; diberi label "Ilustrasi" di UI. Bukan klaim proyek aktual. |
| `public/images/portfolio/portfolio-2.webp` | `app/assets/images/portfolios/portfolio-2.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Digunakan hanya sebagai **prototipe visual**; diberi label "Ilustrasi" di UI. |
| `public/images/portfolio/portfolio-3.webp` | `app/assets/images/portfolios/portfolio-3.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Digunakan hanya sebagai **prototipe visual**; diberi label "Ilustrasi" di UI. |
| `public/images/portfolio/portfolio-4.webp` | `app/assets/images/portfolios/portfolio-4.png` | Disediakan oleh pemilik proyek (workspace lokal) | **Perlu konfirmasi lisensi/kepemilikan** | Digunakan hanya sebagai **prototipe visual**; diberi label "Ilustrasi" di UI. |
| Ilustrasi peta area layanan | `app/components/sections/CoverageSection.vue` (inline SVG) | Dibuat internal untuk project ini | Internal/original project asset | Tidak merepresentasikan lokasi nyata. Label area dapat diedit di `app/data/site.ts`. |

## Catatan integritas konten

- Aset portofolio **tidak** dipresentasikan sebagai proyek aktual PT Mahakarya Bangunan Nusantara.
- Foto layanan diberi label "Foto ilustrasi" di UI.
- Tidak ada foto klien, testimoni, logo mitra, atau identitas pihak ketiga yang difabrikasi.
- Logo perusahaan resmi belum disediakan; header/footer memakai wordmark teks placeholder.

## Optimasi

- Konversi dilakukan dengan `sharp` ke format WebP.
- Gambar hero dimuat dengan `loading="eager"` dan `fetchpriority="high"`.
- Gambar non-hero dimuat dengan `loading="lazy"` dan `decoding="async"`.
- Dimensi `width`/`height` dicantumkan untuk mengurangi layout shift.
