export interface PortfolioItem {
  id: string
  title: string
  category: string
  description: string
  image: string
  imageAlt: string
  location: string
  year: string
  /**
   * Tandai true untuk data demonstrasi, bukan proyek resmi perusahaan.
   * Item dengan isDemo: true hanya ditampilkan di lingkungan pengembangan
   * dan tidak boleh ikut dirilis ke produksi.
   */
  isDemo: boolean
}

/**
 * Data demonstrasi untuk tata letak portofolio.
 * Data ini bukan daftar proyek resmi PT Mahakarya Bangunan Nusantara
 * dan harus diganti dengan data terverifikasi sebelum dipublikasikan.
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'demo-hunian-1',
    title: 'Proyek Pembangunan Gedung Hunian',
    category: 'Konstruksi Bangunan',
    description:
      'Perencanaan dan pelaksanaan konstruksi gedung hunian dengan penekanan pada struktur, kenyamanan, dan efisiensi ruang sesuai kebutuhan penghuni.',
    image: '/images/portfolio/portfolio-1.webp',
    imageAlt: 'Gedung hunian modern dengan fasad kontemporer',
    location: 'Lokasi proyek',
    year: 'Tahun proyek',
    isDemo: true,
  },
  {
    id: 'demo-infrastruktur-1',
    title: 'Proyek Infrastruktur Jalan',
    category: 'Sipil & Infrastruktur',
    description:
      'Pekerjaan konstruksi sipil dan peningkatan kualitas infrastruktur jalan untuk mendukung aksesibilitas dan kelancaran mobilitas lingkungan.',
    image: '/images/portfolio/portfolio-2.webp',
    imageAlt: 'Pekerjaan konstruksi jalan dan infrastruktur',
    location: 'Lokasi proyek',
    year: 'Tahun proyek',
    isDemo: true,
  },
  {
    id: 'demo-plumbing-elektrikal-1',
    title: 'Proyek Instalasi Plumbing & Elektrikal',
    category: 'Plumbing & Elektrikal',
    description:
      'Instalasi dan pemeriksaan sistem plumbing, saluran air, serta jaringan kelistrikan untuk mendukung kebutuhan fungsional bangunan.',
    image: '/images/portfolio/portfolio-3.webp',
    imageAlt: 'Instalasi sistem plumbing dan kelistrikan bangunan',
    location: 'Lokasi proyek',
    year: 'Tahun proyek',
    isDemo: true,
  },
  {
    id: 'demo-arsitektural-1',
    title: 'Proyek Perencanaan Arsitektural',
    category: 'Layanan Arsitektural',
    description:
      'Studi kelayakan dan perencanaan arsitektural yang terstruktur untuk menghasilkan desain yang sesuai kebutuhan dan konteks proyek.',
    image: '/images/portfolio/portfolio-4.webp',
    imageAlt: 'Perencanaan dan desain arsitektural bangunan',
    location: 'Lokasi proyek',
    year: 'Tahun proyek',
    isDemo: true,
  },
]