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
  startPage: number
  endPage: number
  publicPreviewPath: string
}

/**
 * Metadata dokumen legalitas PT Mahakarya Bangunan Nusantara.
 *
 * Nomor halaman mengikuti urutan PDF gabungan:
 * - Akta Pendirian: halaman 1-24
 * - Pengesahan Badan Hukum: halaman 25-26
 * - NIB: halaman 27-32
 *
 * `publicPreviewPath` dipakai oleh pratinjau individual pada section Legalitas.
 * PDF gabungan untuk viewer dedicated disimpan sebagai server asset.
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
    startPage: 1,
    endPage: 24,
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
    startPage: 25,
    endPage: 26,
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
    startPage: 27,
    endPage: 32,
    publicPreviewPath: nibDocument,
  },
]

/** Public endpoint for the combined PDF used by the viewer and direct link. */
export const legalDocumentsCombinedPath = '/api/legal-documents/combined'

export const legalDocumentPageCount = Math.max(
  ...legalDocuments.map(document => document.endPage),
)

export function findLegalDocumentGroup(id: string | null | undefined) {
  return legalDocuments.find(document => document.id === id) ?? legalDocuments[0]!
}

export function findLegalDocumentGroupForPage(pageNumber: number) {
  return legalDocuments.find(
    document => pageNumber >= document.startPage && pageNumber <= document.endPage,
  ) ?? legalDocuments[0]!
}
