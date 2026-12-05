import {
  createError,
  defineEventHandler,
  setHeader,
} from 'h3'

const ASSET_NAME = 'Dokumen_Legalitas_PT_Mahakarya_Bangunan_Nusantara_Gabungan.pdf'

/**
 * Dokumen gabungan disimpan sebagai server asset, bukan sebagai file statis
 * di folder public. Endpoint ini menjadi satu-satunya jalur untuk memuat PDF
 * ke viewer sekaligus menyediakan berkas yang dapat diunduh dari halaman.
 */
export default defineEventHandler(async (event) => {
  const storage = useStorage('assets:legal-documents')
  const asset = await storage.getItemRaw(ASSET_NAME)

  if (!asset) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Dokumen legalitas tidak ditemukan',
    })
  }

  setHeader(event, 'Content-Type', 'application/pdf')
  setHeader(event, 'Content-Disposition', 'inline; filename="dokumen-legalitas.pdf"')
  setHeader(event, 'Cache-Control', 'public, max-age=3600')
  setHeader(event, 'X-Content-Type-Options', 'nosniff')

  if (typeof asset.length === 'number') {
    setHeader(event, 'Content-Length', asset.length)
  }

  return asset
})
