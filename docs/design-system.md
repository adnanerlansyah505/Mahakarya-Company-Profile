# Design System — PT Mahakarya Bangunan Nusantara

Dokumen ini adalah acuan visual dan teknis untuk seluruh halaman company profile.
Sumber kebenaran token adalah [`app/assets/css/main.css`](../app/assets/css/main.css).
Jangan menulis nilai hex, ukuran font, atau shadow baru langsung di dalam komponen.

**Status:** Fase 1 — fondasi proyek, Nuxt UI 4, Tailwind CSS 4, dan komponen dasar.
**Tema:** light-only. Dark mode belum disediakan karena belum ada desainnya.

---

## 1. Warna

Warna brand diambil dari design reference dan dipetakan menjadi skala Tailwind
`50–950` agar kompatibel dengan sistem warna Nuxt UI.

### 1.1 Anchor warna brand

| Nama | Token | Hex | Penggunaan utama |
| --- | --- | --- | --- |
| Primary Navy | `navy-900` | `#142B45` | Heading, navigasi, section gelap |
| Dark Charcoal | `charcoal-900` | `#202B36` | Teks highlighted, neutral-900 |
| Secondary Blue | `navy-600` | `#34536F` | Tombol sekunder, outline, tautan |
| Construction Orange | `orange-500` | `#F28C28` | CTA utama, aksen, ikon |
| Safety Yellow | `safety-500` | `#F4C542` | Highlight, label di atas navy |
| Off White | `offwhite` | `#F7F8FA` | Latar halaman |
| White | `white` | `#FFFFFF` | Kartu dan permukaan |
| Body Text | `charcoal-600` | `#4B5563` | Teks paragraf |

### 1.2 Skala lengkap

| Shade | Navy | Charcoal | Orange | Safety |
| --- | --- | --- | --- | --- |
| 50 | `#F3F6FA` | `#F5F6F8` | `#FEF7ED` | `#FEFBEA` |
| 100 | `#E6EDF5` | `#E9ECF0` | `#FDEBD4` | `#FDF5C4` |
| 200 | `#C9D8E7` | `#D5DAE1` | `#FAD5A8` | `#FAE98B` |
| 300 | `#A3BAD2` | `#B6BEC9` | `#F7BA72` | `#F7DA5B` |
| 400 | `#7698B8` | `#8F9AA9` | `#F5A249` | `#F5CE44` |
| 500 | `#52779A` | `#6B7787` | `#F28C28` | `#F4C542` |
| 600 | `#34536F` | `#4B5563` | `#DB7411` | `#D6A61E` |
| 700 | `#2A445C` | `#3A4350` | `#B65B0E` | `#AF8416` |
| 800 | `#1F3449` | `#2C3743` | `#91480E` | `#8A6818` |
| 900 | `#142B45` | `#202B36` | `#753B10` | `#6E5418` |
| 950 | `#0A1A2A` | `#131B24` | `#402008` | `#3E2E08` |

### 1.3 Pemetaan semantik Nuxt UI

| Alias | Skala | Alasan |
| --- | --- | --- |
| `primary` | `orange` | CTA utama pada desain memakai Construction Orange |
| `secondary` | `navy` | Aksi sekunder dan identitas brand |
| `info` | `navy` | Informasi memakai Secondary Blue |
| `warning` | `safety` | Safety Yellow untuk peringatan/aksen |
| `neutral` | `charcoal` | Teks, border, dan permukaan netral |
| `success` | default Tailwind green | Status berhasil |
| `error` | default Tailwind red | Validasi dan error |

Nuxt UI memakai shade `500` untuk `--ui-primary`, sehingga token di-override
secara eksplisit agar nilai brand presisi:

```css
:root {
  --ui-primary: var(--color-orange-500);   /* #F28C28 */
  --ui-secondary: var(--color-navy-600);   /* #34536F */
  --ui-warning: var(--color-safety-500);   /* #F4C542 */
  --ui-text: var(--color-charcoal-600);    /* #4B5563 */
}
```

### 1.4 Aturan aksesibilitas

- Body text memakai `charcoal-600` di atas `white` atau `offwhite`.
- Untuk teks berwarna oranye di atas latar terang, gunakan `orange-700`.
  Ikon non-teks boleh memakai `orange-600` karena ambang kontrasnya 3:1.
- `orange-500` dipakai sebagai latar CTA utama dengan teks `navy-950`.
  Jangan memakai teks putih di atas `orange-500`: kontrasnya sekitar 2,45:1
  dan tidak memenuhi WCAG AA.
- Safety Yellow tidak boleh dipakai sebagai warna teks di atas putih. Gunakan
  `safety-600`/`safety-700` untuk teks, dan teks navy di atas `safety-500`.
- Section gelap memakai `bg-navy-900` dengan teks `white` dan teks sekunder
  `navy-100`.
- Jangan memakai `#000000`; gunakan `charcoal-950`/`navy-950`.

---

## 2. Tipografi

| Peran | Font | Utility |
| --- | --- | --- |
| Heading / display | Manrope | `font-display` |
| Body / UI | Inter | `font-sans` |

Font dimuat otomatis oleh `@nuxt/fonts` (via Nuxt UI) dan di-self-host pada
build produksi.

### 2.1 Skala teks

| Peran | Ukuran mobile → desktop | Line height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| Display / H1 | 36 → 60 px | 1.08 | 700 | `tracking-tight` |
| H2 | 30 → 48 px | 1.12 | 700 | `tracking-tight` |
| H3 | 24 → 30 px | 1.25 | 700 | normal |
| H4 | 20 → 24 px | 1.25 | 700 | normal |
| Body large | 18 px | 1.6 | 400 | normal |
| Body | 16 px | 1.625 | 400 | normal |
| Body small | 14 px | 1.5 | 400 | normal |
| Caption | 12 px | 1.5 | 500 | normal |
| Eyebrow | 12 px | 1.5 | 600 | `0.16em`, uppercase |
| Button | 14–16 px | 1.25 | 600 | normal |

### 2.2 Aturan

- Semua heading memakai `font-display` dan warna `navy-900` secara default.
- Gunakan `SectionHeading` untuk heading section agar ukuran dan warna konsisten.
- Paragraf memakai `text-body` (`charcoal-600`) dan `leading-relaxed`.
- Gunakan `text-balance` pada heading dan `text-wrap: pretty` pada paragraf
  (sudah diterapkan di base CSS).
- Eyebrow selalu huruf kapital, pendek (1–3 kata), dan memakai `orange-700`
  di latar terang atau `safety-400` di latar navy.

---

## 3. Spacing

Basis spacing adalah **4 px** (skala Tailwind). Nilai yang umum dipakai:

| Utility | Nilai | Penggunaan |
| --- | --- | --- |
| `1` | 4 px | Jarak ikon–teks kecil |
| `2` | 8 px | Gap antar elemen rapat |
| `3` | 12 px | Padding kecil |
| `4` | 16 px | Padding dasar / gutter mobile |
| `6` | 24 px | Gap kartu / gutter tablet |
| `8` | 32 px | Jarak antar blok / gutter desktop |
| `12` | 48 px | Jarak antar sub-section |
| `16` | 64 px | Section mobile |
| `20` | 80 px | Section tablet |
| `28` | 112 px | Section desktop |

### 3.1 Section

Gunakan utility `section-y`:

```html
<section class="section-y">...</section>
```

| Breakpoint | Padding vertikal |
| --- | --- |
| < 640 px | 64 px |
| ≥ 640 px | 80 px |
| ≥ 1024 px | 112 px |

### 3.2 Container

`AppContainer` membungkus `UContainer` dan memakai token berikut:

| Token | Lebar | Kegunaan |
| --- | --- | --- |
| `--container-page` | 1280 px | Konten halaman utama |
| `--container-narrow` | 768 px | Konten artikel/form |
| `--container-wide` | 1440 px | Galeri lebar |

Gutter bawaan: `16px` mobile, `24px` tablet, `32px` desktop.

### 3.3 Grid dan stack

- Gap kartu: `gap-6` (24 px) mobile, `gap-8` (32 px) desktop.
- Jarak heading ke konten: `mt-6` atau `mt-8`.
- Jarak antar section: gunakan `section-y`, bukan margin manual.

---

## 4. Breakpoints

Mengikuti breakpoint bawaan Tailwind CSS 4:

| Nama | Lebar | Perilaku umum |
| --- | --- | --- |
| default | 0 px | Mobile-first |
| `sm` | 640 px | Tablet kecil |
| `md` | 768 px | Tablet |
| `lg` | 1024 px | Desktop kecil |
| `xl` | 1280 px | Desktop |
| `2xl` | 1536 px | Layar lebar |

Gunakan pendekatan mobile-first (`text-base sm:text-lg lg:text-xl`).

---

## 5. Border radius

Nuxt UI menghitung radius dari `--ui-radius: 0.25rem`:

| Utility | Nilai | Penggunaan |
| --- | --- | --- |
| `rounded-sm` | 4 px | Elemen kecil |
| `rounded-md` | 6 px | Tombol, input, badge |
| `rounded-lg` | 8 px | Panel kecil |
| `rounded-xl` | 12 px | Media/gambar |
| `rounded-2xl` | 16 px | Kartu |
| `rounded-3xl` | 24 px | Blok besar |
| `rounded-full` | 9999 px | Pill/avatar |

Jangan mengubah `--ui-radius` per komponen. Jika sebuah komponen butuh radius
berbeda, gunakan utility radius yang sudah ada.

---

## 6. Shadow dan border

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `shadow-card` | shadow navy sangat halus + blur 32 px | Kartu default |
| `shadow-card-hover` | bayangan lebih dalam | Kartu interaktif saat hover |
| `shadow-header` | garis 1 px halus | Header lengket (fase berikutnya) |

Border default memakai `1px` `charcoal-200`. Untuk section gelap gunakan
`border-white/10`. Hindari shadow berat; elevasi utama tetap berasal dari
kontras warna, bukan bayangan.

---

## 7. Komponen dasar

### 7.1 `BaseButton`

Membungkus `UButton` dan memetakan varian desain.

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `primary`, `secondary`, `outline`, `ghost`, `link`, `inverse` | `primary` |
| `size` | `sm`, `md`, `lg` | `md` |
| `block` | boolean | `false` |
| `loading` | boolean | `false` |
| `disabled` | boolean | `false` |
| `icon` / `trailingIcon` | nama ikon Lucide | — |
| `to` / `href` | tautan internal/eksternal | — |

Varian:

| Varian | Tampilan | Penggunaan |
| --- | --- | --- |
| `primary` | Orange solid, teks navy | CTA utama |
| `secondary` | Navy solid | Aksi sekunder |
| `outline` | Border navy, latar transparan | Aksi alternatif |
| `ghost` | Tanpa latar | Aksi tersier |
| `link` | Teks oranye | Tautan inline |
| `inverse` | Putih solid, teks navy | Di atas section navy |

```vue
<BaseButton size="lg" trailing-icon="i-lucide-arrow-right">
  Konsultasi Gratis
</BaseButton>

<BaseButton variant="outline">
  Lihat Layanan
</BaseButton>

<BaseButton variant="inverse" to="/kontak">
  Hubungi Kami
</BaseButton>
```

### 7.2 `AppContainer`

Membungkus `UContainer` dan menyediakan tiga lebar.

| Prop | Nilai | Default |
| --- | --- | --- |
| `size` | `default`, `narrow`, `wide` | `default` |

```vue
<AppContainer>
  <SectionHeading title="Layanan Kami" />
</AppContainer>

<AppContainer size="narrow">
  <BaseCard>...</BaseCard>
</AppContainer>
```

### 7.3 `SectionHeading`

| Prop | Nilai | Default |
| --- | --- | --- |
| `eyebrow` | string | — |
| `title` | string | wajib |
| `description` | string | — |
| `as` | `h1`, `h2`, `h3`, `h4` | `h2` |
| `align` | `left`, `center` | `left` |
| `tone` | `light`, `dark` | `light` |

```vue
<SectionHeading
  eyebrow="Layanan"
  title="Solusi Konstruksi Terpadu"
  description="Dari perencanaan hingga serah terima proyek."
  align="center"
/>

<SectionHeading
  tone="dark"
  eyebrow="Mulai Proyek"
  title="Rencanakan Proyek Anda Bersama Kami"
/>
```

### 7.4 `BaseCard`

Membungkus `UCard` dengan gaya kartu brand: permukaan putih, border
`charcoal-200`, radius 16 px, dan `shadow-card`.

| Prop | Nilai | Default |
| --- | --- | --- |
| `hoverable` | boolean | `false` |

Slot: `header`, default, `footer`.

```vue
<BaseCard hoverable>
  <template #header>
    <h3 class="font-display text-lg font-bold">Konstruksi Bangunan</h3>
  </template>

  <p class="text-sm text-charcoal-600">Deskripsi layanan.</p>

  <template #footer>
    <BaseButton variant="link" trailing-icon="i-lucide-arrow-right">
      Pelajari layanan
    </BaseButton>
  </template>
</BaseCard>
```

---

## 8. Konvensi implementasi

- Gunakan token warna (`bg-navy-900`, `text-charcoal-600`, `bg-orange-500`);
  jangan menulis hex langsung di template.
- Gunakan `section-y` untuk padding section dan `AppContainer` untuk lebar
  konten. Jangan membuat container baru.
- Gunakan `SectionHeading` untuk heading section agar hierarki konsisten.
- Gunakan `BaseButton`, `BaseCard`, dan `AppContainer` sebelum membuat komponen
  baru. Tambahkan komponen hanya jika ada pola yang benar-benar berulang.
- Ikon memakai `UIcon` dengan nama Lucide, contoh `i-lucide-arrow-right`.
  Ukuran umum: `size-4` (16 px), `size-5` (20 px), `size-6` (24 px).
- Section gelap memakai `bg-navy-900`; beri jarak dan kontras yang cukup untuk
  teks putih.
- Jangan menambahkan dark mode sampai desain dark tersedia.
- Jangan menambahkan Pinia, API, CMS, atau backend pada fase ini.
- Semua komponen dasar menggunakan TypeScript strict dan auto-import Nuxt.

---

## 9. Validasi

```bash
npm run typecheck
npm run build
npm run dev -- --port 3100
```

Periksa bahwa:

1. Tidak ada error TypeScript.
2. Build produksi selesai tanpa error.
3. Halaman `/` merespons HTTP 200.
4. CSS hasil build memuat token `--color-navy-900`, `--color-orange-500`,
   `--color-safety-500`, dan `--color-charcoal-600`.
5. Komponen `BaseButton`, `BaseCard`, `SectionHeading`, dan `AppContainer`
   terdaftar di auto-import Nuxt.
