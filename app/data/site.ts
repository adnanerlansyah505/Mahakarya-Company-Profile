export interface SiteConfig {
  name: string
  shortName: string
  legalName: string
  domicile: string
  /** Usulan dari PRD; perlu persetujuan sebelum dipublikasikan sebagai klaim resmi. */
  tagline: string
  /** Usulan dari PRD; tampilkan dengan label "USULAN". */
  vision: string
  description: string
  address: string
  phone: string
  phoneUrl: string
  whatsapp: string
  whatsappUrl: string
  email: string
  emailUrl: string
  mapsUrl: string
}

export const site: SiteConfig = {
  name: 'PT Mahakarya Bangunan Nusantara',
  shortName: 'Mahakarya',
  legalName: 'PT Mahakarya Bangunan Nusantara',
  domicile: 'Kota Bekasi, Jawa Barat',
  tagline: 'Membangun dengan Integritas, Menghadirkan Kualitas.',
  vision:
    'Menjadi mitra konstruksi dan solusi bangunan yang tepercaya melalui pekerjaan yang berkualitas, terencana, dan berorientasi pada kebutuhan pelanggan.',
  description:
    'Perusahaan yang bergerak di bidang konstruksi bangunan, infrastruktur, instalasi plumbing dan elektrikal, serta layanan arsitektural.',
  // Data kontak dummy — ganti dengan data resmi setelah dikonfirmasi.
  address: 'Jl. Raya Narogong No. 88, Bekasi, Jawa Barat 17116',
  phone: '+62 21 8900 1234',
  phoneUrl: 'tel:+622189001234',
  whatsapp: '+62 812 3456 7890',
  whatsappUrl: 'https://wa.me/6281234567890',
  email: 'info@mahakaryabangunan.co.id',
  emailUrl: 'mailto:info@mahakaryabangunan.co.id',
  mapsUrl: 'https://maps.google.com/?q=Bekasi,+Jawa+Barat',
}

export const companyFacts = {
  legalBasis:
    'Didirikan berdasarkan Akta Pendirian Perseroan Terbatas No. 06 tanggal 28 Juli 2026 dan memperoleh pengesahan dari Kementerian Hukum Republik Indonesia pada 30 Juli 2026.',
  scope:
    'Ruang lingkup kegiatan mencakup konstruksi gedung, konstruksi sipil dan infrastruktur, instalasi plumbing dan elektrikal, serta layanan arsitektural.',
}

export const coverageNotes = {
  primaryLabel: 'Area prioritas',
  secondaryLabel: 'Penyesuaian berdasarkan kebutuhan proyek',
  disclaimer: 'Detail wilayah layanan akan diperbarui setelah konfirmasi resmi.',
}
