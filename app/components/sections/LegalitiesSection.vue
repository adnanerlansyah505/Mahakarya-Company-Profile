<script setup lang="ts">
import { legalDocuments, type LegalDocumentItem } from '~/data/legal-documents'

const selectedDocument = ref<LegalDocumentItem | null>(null)
const previewOpen = ref(false)

function openPreview(document: LegalDocumentItem) {
  selectedDocument.value = document
  previewOpen.value = true
}
</script>

<template>
  <section id="legalitas" class="section-y scroll-mt-24 bg-offwhite">
    <AppContainer>
      <SectionHeading
        eyebrow="Legalitas Perusahaan"
        eyebrow-line
        size="compact"
        title="Legalitas dan Identitas Perusahaan"
        description="Sebagai perusahaan berbadan hukum, PT Mahakarya Bangunan Nusantara memiliki dokumen pendirian dan identitas perizinan usaha sebagai dasar legalitas perusahaan."
        as="h2"
        class="max-w-3xl"
      />

      <ul role="list" class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <li
          v-for="document in legalDocuments"
          :key="document.id"
          class="h-full"
        >
          <LegalDocumentCard :document="document" @preview="openPreview" />
        </li>
      </ul>

      <LegalDocumentPreview
        v-model:open="previewOpen"
        :document="selectedDocument"
      />
    </AppContainer>
  </section>
</template>
