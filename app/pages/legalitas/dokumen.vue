<script setup lang="ts">
import {
  legalDocumentPageCount,
  legalDocuments,
  legalDocumentsCombinedPath,
} from '~/data/legal-documents'

const route = useRoute()
const router = useRouter()

const sourceUrl = legalDocumentsCombinedPath
const combinedDownloadName = 'Dokumen-Legalitas-PT-Mahakarya-Bangunan-Nusantara.pdf'

const isDownloading = ref(false)
const downloadError = ref<string | null>(null)

async function downloadCombinedDocument() {
  if (isDownloading.value) {
    return
  }

  isDownloading.value = true
  downloadError.value = null

  try {
    const response = await fetch(sourceUrl, { cache: 'no-store' })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const blob = await response.blob()
    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = objectUrl
    link.download = combinedDownloadName
    document.body.appendChild(link)
    link.click()
    link.remove()

    // Keep the object URL alive long enough for the browser to finish writing
    // the downloaded file, then release it.
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000)
  } catch (error) {
    console.error('Gagal mengunduh dokumen legalitas', error)
    downloadError.value = 'Dokumen gagal diunduh. Silakan coba lagi.'
  } finally {
    isDownloading.value = false
  }
}

const initialGroupId = computed(() => {
  const queryValue = route.query.dokumen
  const value = Array.isArray(queryValue) ? queryValue[0] : queryValue
  return value || legalDocuments[0]!.id
})

function handleGroupChange(groupId: string) {
  if (route.query.dokumen === groupId) {
    return
  }

  void router.replace({
    query: {
      ...route.query,
      dokumen: groupId,
    },
  })
}

useSeoMeta({
  title: 'Dokumen Legalitas',
  description:
    'Dokumen legalitas PT Mahakarya Bangunan Nusantara: akta pendirian, pengesahan badan hukum, dan Nomor Induk Berusaha.',
})
</script>

<template>
  <div>
    <section class="border-b border-white/10 bg-navy-950 text-white">
      <AppContainer class="py-8 sm:py-10 lg:py-12">
        <nav aria-label="Breadcrumb">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-white/55 sm:text-sm">
            <li>
              <NuxtLink to="/" class="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400">
                Beranda
              </NuxtLink>
            </li>
            <li aria-hidden="true">
              <UIcon name="i-lucide-chevron-right" class="size-3.5" />
            </li>
            <li>
              <NuxtLink to="/#legalitas" class="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400">
                Legalitas
              </NuxtLink>
            </li>
            <li aria-hidden="true">
              <UIcon name="i-lucide-chevron-right" class="size-3.5" />
            </li>
            <li aria-current="page" class="text-white">
              Dokumen Legalitas
            </li>
          </ol>
        </nav>

        <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHeading
            eyebrow="Dokumen Legalitas"
            eyebrow-line
            tone="dark"
            size="compact"
            title="Dokumen Legalitas Perusahaan"
            description="Telusuri dokumen pendirian, pengesahan badan hukum, dan perizinan berusaha PT Mahakarya Bangunan Nusantara dalam satu viewer dokumen."
            as="h1"
            class="max-w-3xl"
          />

          <div class="flex flex-col gap-3 lg:items-end">
            <div class="flex flex-wrap gap-2 lg:justify-end">
              <span class="border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80">
                {{ legalDocumentPageCount }} halaman
              </span>
              <span class="border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80">
                {{ legalDocuments.length }} dokumen
              </span>
            </div>

            <div class="flex flex-wrap gap-2 lg:justify-end">
              <BaseButton
                :href="sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-light"
                size="sm"
                icon="i-lucide-external-link"
              >
                Lihat Dokumen di Tab Baru
              </BaseButton>

              <BaseButton
                variant="primary"
                size="sm"
                icon="i-lucide-download"
                :loading="isDownloading"
                :disabled="isDownloading"
                @click="downloadCombinedDocument"
              >
                Unduh Dokumen
              </BaseButton>
            </div>

            <p
              v-if="downloadError"
              class="text-xs font-medium text-orange-300 lg:text-right"
              role="alert"
            >
              {{ downloadError }}
            </p>
          </div>
        </div>

        <div class="mt-6">
          <NuxtLink
            to="/#legalitas"
            class="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400"
          >
            <UIcon name="i-lucide-arrow-left" class="size-4" aria-hidden="true" />
            Kembali ke Legalitas
          </NuxtLink>
        </div>
      </AppContainer>
    </section>

    <section class="bg-offwhite py-8 sm:py-10 lg:py-12">
      <AppContainer size="wide">
        <LegalDocumentsViewer
          :documents="legalDocuments"
          :initial-group-id="initialGroupId"
          :source-url="sourceUrl"
          @group-change="handleGroupChange"
        />
      </AppContainer>
    </section>
  </div>
</template>
