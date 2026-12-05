<script setup lang="ts">
import {
  legalDocumentPageCount,
  legalDocuments,
} from '~/data/legal-documents'

const route = useRoute()
const router = useRouter()

const sourceUrl = '/api/legal-documents/combined'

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

          <div class="flex flex-wrap gap-2 lg:justify-end">
            <span class="border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80">
              {{ legalDocumentPageCount }} halaman
            </span>
            <span class="border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80">
              {{ legalDocuments.length }} dokumen
            </span>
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
