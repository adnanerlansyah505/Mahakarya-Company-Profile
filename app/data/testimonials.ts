export interface TestimonialItem {
  id: string
  quote: string
  attribution: string
  category: string
  /**
   * Tandai true untuk data demonstrasi, bukan umpan balik klien asli.
   * Item dengan isDemo: true hanya ditampilkan di lingkungan pengembangan
   * dan tidak boleh ikut dirilis ke produksi.
   */
  isDemo: boolean
}

/**
 * Data demonstrasi untuk tata letak testimoni.
 * Kutipan ini bersifat fiktif dan bukan umpan balik asli dari klien.
 * Data ini harus diganti dengan testimoni terverifikasi sebelum dipublikasikan.
 */
export const testimonials: TestimonialItem[] = [
  {
    id: 'demo-testimoni-1',
    quote:
      'Komunikasi dan koordinasi pekerjaan disusun dengan jelas sejak tahap awal perencanaan.',
    attribution: 'Klien Proyek Hunian',
    category: 'Konstruksi Bangunan',
    isDemo: true,
  },
  {
    id: 'demo-testimoni-2',
    quote:
      'Pendekatan perencanaan yang terstruktur membantu kami memahami kebutuhan pekerjaan secara lebih baik.',
    attribution: 'Mitra Proyek Infrastruktur',
    category: 'Sipil & Infrastruktur',
    isDemo: true,
  },
  {
    id: 'demo-testimoni-3',
    quote:
      'Proses diskusi kebutuhan desain dan perencanaan berjalan secara terarah dan profesional.',
    attribution: 'Klien Layanan Arsitektural',
    category: 'Layanan Arsitektural',
    isDemo: true,
  },
]