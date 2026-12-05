import aktaPendirianDocument from '~/assets/images/documents/02_Akta_Pendirian_PT_Mahakarya_Bangunan_Nusantara.pdf?url'
import nibDocument from '~/assets/images/documents/01_NIB_PT_Mahakarya_Bangunan_Nusantara.pdf?url'
import pengesahanBadanHukumDocument from '~/assets/images/documents/03_SK_Pengesahan_Badan_Hukum_PT_Mahakarya_Bangunan_Nusantara.pdf?url'

export interface LegalDocumentItem {
  id: string
  title: string
  subtitle: string
  description: string
  documentNumberLabel: string
  documentNumber: string
  status?: string
  issueDate: string
  icon: string
  approvedForPublic: boolean
  publicPreviewPath: string | null
}

/**
 * Metadata dokumen legalitas yang ditampilkan pada situs.
 *
 * Pemilik proyek telah memberikan persetujuan eksplisit untuk menampilkan
 * dokumen asli. Berkas PDF disimpan di `app/assets/images/documents/` dan
 * diproses sebagai aset oleh Vite, sehingga tidak perlu menyalinnya ke
 * `public/documents/`. Tinjau kembali persetujuan ini sebelum menambahkan
 * atau mengganti dokumen.
 */
export const legalDocuments: LegalDocumentItem[] = [
  {
    id: 'akta-pendirian',
    title: 'Akta Pendirian',
    subtitle: 'Akta Pendirian Perseroan Terbatas',
    description: 'Dokumen pendirian PT Mahakarya Bangunan Nusantara.',
    documentNumberLabel: 'Nomor Dokumen',
    documentNumber: '06',
    issueDate: '28 Juli 2026',
    icon: 'i-lucide-file-text',
    approvedForPublic: true,
    publicPreviewPath: aktaPendirianDocument,
  },
  {
    id: 'pengesahan-badan-hukum',
    title: 'Pengesahan Badan Hukum',
    subtitle: 'Surat Keputusan Menteri Hukum Republik Indonesia',
    description: 'Pengesahan pendirian badan hukum perseroan.',
    documentNumberLabel: 'Nomor Referensi',
    documentNumber: 'AHU-0061175.AH.01.01.TAHUN 2026',
    issueDate: '30 Juli 2026',
    icon: 'i-lucide-shield-check',
    approvedForPublic: true,
    publicPreviewPath: pengesahanBadanHukumDocument,
  },
  {
    id: 'nib',
    title: 'Nomor Induk Berusaha (NIB)',
    subtitle: 'Nomor Induk Berusaha',
    description: 'Identitas perizinan berusaha perusahaan.',
    documentNumberLabel: 'Status',
    documentNumber: '',
    status: 'NIB diterbitkan melalui sistem OSS.',
    issueDate: '10 Agustus 2026',
    icon: 'i-lucide-clipboard-check',
    approvedForPublic: true,
    publicPreviewPath: nibDocument,
  },
]
