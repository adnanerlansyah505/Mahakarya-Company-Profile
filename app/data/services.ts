export interface ServiceItem {
  id: string
  number: string
  title: string
  description: string
  image: string
  imageAlt: string
  icon: string
}

export const services: ServiceItem[] = [
  {
    id: 'konstruksi-bangunan',
    number: '01',
    title: 'Konstruksi Bangunan',
    description:
      'Pembangunan, pemeliharaan, renovasi, dan pembangunan kembali gedung hunian, perkantoran, penginapan, fasilitas olahraga, serta bangunan lainnya sesuai kebutuhan proyek.',
    image: '/images/services/building-construction.webp',
    imageAlt: 'Pekerja konstruksi pada struktur bangunan bertingkat',
    icon: 'i-lucide-building-2',
  },
  {
    id: 'sipil-infrastruktur',
    number: '02',
    title: 'Sipil & Infrastruktur',
    description:
      'Pekerjaan konstruksi sipil elektrikal serta pembangunan dan pemeliharaan infrastruktur jalan untuk mendukung kebutuhan lingkungan dan fasilitas.',
    image: '/images/services/infrastructure.webp',
    imageAlt: 'Pekerjaan pemadatan aspal pada proyek infrastruktur jalan',
    icon: 'i-lucide-route',
  },
  {
    id: 'plumbing-elektrikal',
    number: '03',
    title: 'Plumbing & Elektrikal',
    description:
      'Instalasi plumbing, saluran air bersih, sanitasi, drainase, serta pemasangan dan pemeliharaan jaringan instalasi kelistrikan bangunan.',
    image: '/images/services/plumbing-electrical.webp',
    imageAlt: 'Teknisi memeriksa instalasi pipa dan sistem utilitas bangunan',
    icon: 'i-lucide-wrench',
  },
  {
    id: 'layanan-arsitektural',
    number: '04',
    title: 'Layanan Arsitektural',
    description:
      'Studi kelayakan, konsultasi arsitektur, perencanaan teknis, penilaian bangunan, pengawasan aspek arsitektur, hingga manajemen proyek konstruksi.',
    image: '/images/services/architecture.webp',
    imageAlt: 'Arsitek meninjau gambar teknis dan model bangunan',
    icon: 'i-lucide-drafting-compass',
  },
]
