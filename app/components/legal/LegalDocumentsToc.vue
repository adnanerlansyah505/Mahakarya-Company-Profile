<script setup lang="ts">
import type { LegalDocumentItem } from '~/data/legal-documents'

interface Props {
  documents: LegalDocumentItem[]
  currentPage: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'select-group': [id: string]
  'select-page': [page: number]
}>()

function pagesFor(document: LegalDocumentItem) {
  return Array.from(
    { length: document.endPage - document.startPage + 1 },
    (_, index) => document.startPage + index,
  )
}

function isActiveGroup(document: LegalDocumentItem) {
  return props.currentPage >= document.startPage
    && props.currentPage <= document.endPage
}
</script>

<template>
  <aside class="border border-charcoal-200 bg-white p-4 sm:p-5" aria-labelledby="daftar-isi-heading">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-orange-700">
          Navigasi Dokumen
        </p>
        <h2 id="daftar-isi-heading" class="mt-1 font-display text-lg font-bold tracking-tight text-navy-900">
          Daftar Isi
        </h2>
      </div>
      <span class="shrink-0 border border-charcoal-200 bg-charcoal-50 px-2 py-1 text-[11px] font-semibold text-charcoal-600">
        {{ totalPages }} halaman
      </span>
    </div>

    <div class="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
      <div
        v-for="document in documents"
        :key="document.id"
        class="border transition-colors"
        :class="isActiveGroup(document)
          ? 'border-orange-300 bg-orange-50/50'
          : 'border-charcoal-200 bg-white'"
      >
        <button
          type="button"
          class="flex w-full items-center gap-3 px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500"
          :aria-current="isActiveGroup(document) ? 'true' : undefined"
          @click="emit('select-group', document.id)"
        >
          <span
            class="flex size-9 shrink-0 items-center justify-center border"
            :class="isActiveGroup(document)
              ? 'border-orange-200 bg-white text-orange-700'
              : 'border-charcoal-200 bg-charcoal-50 text-navy-700'"
          >
            <UIcon :name="document.icon" class="size-4" aria-hidden="true" />
          </span>

          <span class="min-w-0 flex-1">
            <span class="block truncate font-display text-sm font-bold leading-snug text-navy-900">
              {{ document.title }}
            </span>
            <span class="mt-0.5 block text-[11px] leading-snug text-charcoal-500">
              Halaman {{ document.startPage }}–{{ document.endPage }}
              · {{ document.endPage - document.startPage + 1 }} halaman
            </span>
          </span>

          <UIcon
            name="i-lucide-chevron-right"
            class="size-4 shrink-0"
            :class="isActiveGroup(document) ? 'text-orange-700' : 'text-charcoal-400'"
            aria-hidden="true"
          />
        </button>

        <div
          v-if="document.endPage > document.startPage"
          class="hidden border-t px-3.5 pb-3.5 pt-3 lg:block"
          :class="isActiveGroup(document) ? 'border-orange-200' : 'border-charcoal-200'"
        >
          <div class="grid grid-cols-6 gap-1.5">
            <button
              v-for="page in pagesFor(document)"
              :key="page"
              type="button"
              class="flex size-8 items-center justify-center border text-[11px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              :class="page === currentPage
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-charcoal-200 bg-white text-charcoal-600 hover:border-navy-300 hover:text-navy-900'"
              :aria-label="`Buka halaman ${page}`"
              :aria-current="page === currentPage ? 'page' : undefined"
              @click="emit('select-page', page)"
            >
              {{ page }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <p class="mt-4 text-xs leading-relaxed text-charcoal-500">
      Pilih dokumen atau nomor halaman untuk menuju bagian terkait. Navigasi
      halaman lengkap juga tersedia pada toolbar viewer.
    </p>
  </aside>
</template>
