<script setup lang="ts">
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import {
  findLegalDocumentGroupForPage,
  type LegalDocumentItem,
} from '~/data/legal-documents'

interface Props {
  documents: LegalDocumentItem[]
  initialGroupId?: string | null
  sourceUrl?: string | null
}

interface PageSize {
  width: number
  height: number
}

const props = withDefaults(defineProps<Props>(), {
  initialGroupId: null,
  sourceUrl: null,
})

const emit = defineEmits<{
  'group-change': [id: string]
}>()

const DEFAULT_PAGE_SIZE: PageSize = { width: 595, height: 842 }

const viewerShell = ref<HTMLElement | null>(null)
const scrollArea = ref<HTMLElement | null>(null)
const pageStage = ref<HTMLElement | null>(null)

const pdfDocument = shallowRef<PDFDocumentProxy | null>(null)
const pageSizes = ref<Record<number, PageSize>>({})
const referencePageWidth = ref(DEFAULT_PAGE_SIZE.width)
const containerWidth = ref(0)

const loading = ref(Boolean(props.sourceUrl))
const loadError = ref<string | null>(null)
const totalPages = ref(Math.max(...props.documents.map(document => document.endPage)))
const currentPage = ref(1)

const zoomMode = ref<'fit-width' | 'custom'>('fit-width')
const zoomPercent = ref(100)
const isFullscreen = ref(false)
const fullscreenSupported = ref(false)

let loadingTask: PDFDocumentLoadingTask | null = null
let resizeObserver: ResizeObserver | null = null
let scrollFrame = 0

const pages = computed(() =>
  Array.from({ length: totalPages.value }, (_, index) => index + 1),
)

const currentGroup = computed(() =>
  findLegalDocumentGroupForPage(currentPage.value),
)

const fitScale = computed(() => {
  const availableWidth = containerWidth.value > 0 ? containerWidth.value : 820
  return Math.max(0.35, Math.min(1.4, availableWidth / Math.max(1, referencePageWidth.value)))
})

const effectiveScale = computed(() =>
  zoomMode.value === 'fit-width'
    ? fitScale.value
    : Math.max(0.5, Math.min(3, zoomPercent.value / 100)),
)

const zoomLabel = computed(() => `${Math.round(effectiveScale.value * 100)}%`)

const navigationDisabled = computed(() => loading.value || Boolean(loadError.value))

function pageSizeFor(pageNumber: number): PageSize {
  return pageSizes.value[pageNumber] ?? DEFAULT_PAGE_SIZE
}

function scheduleCurrentPageUpdate() {
  if (scrollFrame) {
    return
  }

  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0
    updateCurrentPage()
  })
}

function updateCurrentPage() {
  const container = scrollArea.value

  if (!container) {
    return
  }

  const pageElements = container.querySelectorAll<HTMLElement>('[data-page-number]')

  if (!pageElements.length) {
    return
  }

  const containerTop = container.getBoundingClientRect().top
  let current = pageElements[0]!

  for (const pageElement of pageElements) {
    if (pageElement.getBoundingClientRect().top <= containerTop + 96) {
      current = pageElement
    } else {
      break
    }
  }

  currentPage.value = Number(current.dataset.pageNumber) || 1
}

async function goToPage(pageNumber: number, behavior: ScrollBehavior = 'smooth') {
  const targetPage = Math.min(Math.max(1, Math.round(pageNumber)), totalPages.value)
  currentPage.value = targetPage
  await nextTick()

  const container = scrollArea.value
  const target = container?.querySelector<HTMLElement>(`[data-page-number="${targetPage}"]`)

  if (!container || !target) {
    return
  }

  container.scrollTo({
    top: Math.max(0, target.offsetTop - 16),
    behavior,
  })
}

function goToPreviousPage() {
  void goToPage(currentPage.value - 1)
}

function goToNextPage() {
  void goToPage(currentPage.value + 1)
}

function handleSelectGroup(groupId: string) {
  const group = props.documents.find(document => document.id === groupId)

  if (!group) {
    return
  }

  emit('group-change', groupId)
  void goToPage(group.startPage)
}

function setCustomZoom(nextZoom: number) {
  zoomMode.value = 'custom'
  zoomPercent.value = Math.min(300, Math.max(50, Math.round(nextZoom)))
}

function zoomIn() {
  const currentZoom = zoomMode.value === 'fit-width'
    ? fitScale.value * 100
    : zoomPercent.value
  setCustomZoom(currentZoom + 15)
}

function zoomOut() {
  const currentZoom = zoomMode.value === 'fit-width'
    ? fitScale.value * 100
    : zoomPercent.value
  setCustomZoom(currentZoom - 15)
}

function fitToWidth() {
  zoomMode.value = 'fit-width'
}

async function toggleFullscreen() {
  const shell = viewerShell.value

  if (!shell || !fullscreenSupported.value) {
    return
  }

  try {
    if (document.fullscreenElement === shell) {
      await document.exitFullscreen()
    } else {
      await shell.requestFullscreen()
    }
  } catch (error) {
    console.error('Mode layar penuh tidak dapat diaktifkan', error)
  }
}

function syncFullscreenState() {
  isFullscreen.value = document.fullscreenElement === viewerShell.value
}

async function loadPageSizes(documentProxy: PDFDocumentProxy) {
  const entries = await Promise.all(
    Array.from({ length: documentProxy.numPages }, async (_, index) => {
      const page = await documentProxy.getPage(index + 1)
      const viewport = page.getViewport({ scale: 1 })
      return [
        index + 1,
        { width: viewport.width, height: viewport.height },
      ] as const
    }),
  )

  pageSizes.value = Object.fromEntries(entries)
  referencePageWidth.value = Math.max(...entries.map(([, size]) => size.width))
}

async function initializeViewer() {
  await nextTick()
  const requestedGroup = props.documents.find(document => document.id === props.initialGroupId)
    ?? props.documents[0]

  if (requestedGroup) {
    await goToPage(requestedGroup.startPage, 'auto')
  }

  updateCurrentPage()
}

async function loadDocument() {
  if (!props.sourceUrl) {
    loading.value = false
    loadError.value = 'Sumber dokumen tidak tersedia.'
    return
  }

  loading.value = true
  loadError.value = null

  try {
    const pdfjs = await import('pdfjs-dist')
    pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

    loadingTask = pdfjs.getDocument({
      url: props.sourceUrl,
      disableRange: true,
      disableStream: true,
    })

    const documentProxy = await loadingTask.promise
    pdfDocument.value = documentProxy
    totalPages.value = documentProxy.numPages
    await loadPageSizes(documentProxy)

    loading.value = false
    await initializeViewer()
  } catch (error) {
    console.error('Dokumen legalitas tidak dapat dimuat', error)
    loading.value = false
    loadError.value = 'Dokumen tidak dapat dimuat. Periksa koneksi lalu coba lagi.'
  }
}

watch(
  pageStage,
  (element) => {
    resizeObserver?.disconnect()
    resizeObserver = null

    if (!element) {
      containerWidth.value = 0
      return
    }

    containerWidth.value = element.clientWidth

    if (typeof ResizeObserver === 'undefined') {
      return
    }

    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]

      if (entry) {
        containerWidth.value = entry.contentRect.width
      }
    })

    resizeObserver.observe(element)
  },
  { flush: 'post' },
)

watch(
  () => props.initialGroupId,
  (groupId) => {
    const group = props.documents.find(document => document.id === groupId)

    if (!group || loading.value || loadError.value) {
      return
    }

    void goToPage(group.startPage)
  },
  { flush: 'post' },
)

onMounted(() => {
  fullscreenSupported.value = Boolean(document.fullscreenEnabled)
  document.addEventListener('fullscreenchange', syncFullscreenState)
  void loadDocument()
})

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', syncFullscreenState)
  resizeObserver?.disconnect()
  resizeObserver = null

  if (scrollFrame) {
    cancelAnimationFrame(scrollFrame)
  }

  if (loadingTask) {
    void loadingTask.destroy()
  }
})
</script>

<template>
  <div class="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
    <LegalDocumentsToc
      class="lg:sticky lg:top-24"
      :documents="documents"
      :current-page="currentPage"
      :total-pages="totalPages"
      @select-group="handleSelectGroup"
      @select-page="goToPage"
    />

    <div
      ref="viewerShell"
      class="flex flex-col overflow-hidden border border-charcoal-200 bg-white shadow-card"
      :class="isFullscreen
        ? 'h-dvh w-dvw rounded-none border-0'
        : 'h-[68dvh] min-h-[500px] lg:h-[78dvh] lg:max-h-[900px]'"
      tabindex="-1"
    >
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal-200 bg-white px-3 py-2.5 sm:px-4">
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            class="inline-flex size-9 items-center justify-center border border-charcoal-200 text-navy-900 transition-colors hover:bg-charcoal-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            :disabled="navigationDisabled || currentPage <= 1"
            aria-label="Halaman sebelumnya"
            @click="goToPreviousPage"
          >
            <UIcon name="i-lucide-chevron-left" class="size-4" aria-hidden="true" />
          </button>

          <select
            v-model.number="currentPage"
            class="h-9 min-w-[7.75rem] border border-charcoal-200 bg-white px-2 text-xs font-semibold text-navy-900 transition-colors hover:border-charcoal-300 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            :disabled="navigationDisabled"
            aria-label="Pilih halaman"
            @change="goToPage(currentPage)"
          >
            <option v-for="page in pages" :key="page" :value="page">
              Halaman {{ page }}
            </option>
          </select>

          <span class="hidden text-xs font-medium text-charcoal-500 sm:inline">
            / {{ totalPages }}
          </span>

          <button
            type="button"
            class="inline-flex size-9 items-center justify-center border border-charcoal-200 text-navy-900 transition-colors hover:bg-charcoal-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            :disabled="navigationDisabled || currentPage >= totalPages"
            aria-label="Halaman berikutnya"
            @click="goToNextPage"
          >
            <UIcon name="i-lucide-chevron-right" class="size-4" aria-hidden="true" />
          </button>
        </div>

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            class="inline-flex size-9 items-center justify-center border border-charcoal-200 text-navy-900 transition-colors hover:bg-charcoal-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            :disabled="navigationDisabled"
            aria-label="Perkecil zoom"
            @click="zoomOut"
          >
            <UIcon name="i-lucide-zoom-out" class="size-4" aria-hidden="true" />
          </button>

          <span class="min-w-12 text-center text-xs font-semibold tabular-nums text-charcoal-600">
            {{ zoomLabel }}
          </span>

          <button
            type="button"
            class="inline-flex size-9 items-center justify-center border border-charcoal-200 text-navy-900 transition-colors hover:bg-charcoal-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            :disabled="navigationDisabled"
            aria-label="Perbesar zoom"
            @click="zoomIn"
          >
            <UIcon name="i-lucide-zoom-in" class="size-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            class="inline-flex h-9 items-center justify-center gap-1.5 border border-charcoal-200 px-2.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-charcoal-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            :class="zoomMode === 'fit-width' ? 'border-orange-300 bg-orange-50 text-orange-800' : ''"
            :disabled="navigationDisabled"
            aria-label="Sesuaikan dengan lebar"
            @click="fitToWidth"
          >
            <UIcon name="i-lucide-move-horizontal" class="size-4" aria-hidden="true" />
            <span class="hidden sm:inline">Lebar</span>
          </button>

          <button
            type="button"
            class="inline-flex size-9 items-center justify-center border border-charcoal-200 text-navy-900 transition-colors hover:bg-charcoal-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            :disabled="!fullscreenSupported"
            :aria-label="isFullscreen ? 'Keluar dari layar penuh' : 'Tampilkan layar penuh'"
            @click="toggleFullscreen"
          >
            <UIcon
              :name="isFullscreen ? 'i-lucide-minimize' : 'i-lucide-maximize'"
              class="size-4"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div
        v-if="loading"
        class="flex flex-1 flex-col items-center justify-center gap-3 bg-charcoal-900 px-6 py-16 text-center text-white"
        role="status"
        aria-live="polite"
      >
        <UIcon
          name="i-lucide-loader-circle"
          class="size-7 animate-spin text-orange-400"
          aria-hidden="true"
        />
        <p class="text-sm font-medium text-white/80">
          Memuat dokumen legalitas...
        </p>
        <p class="text-xs text-white/50">
          Menyiapkan {{ totalPages }} halaman dan ukuran halaman.
        </p>
      </div>

      <div
        v-else-if="loadError"
        class="flex flex-1 flex-col items-center justify-center gap-4 bg-charcoal-900 px-6 py-16 text-center text-white"
        role="alert"
      >
        <UIcon
          name="i-lucide-circle-exclamation-point"
          class="size-8 text-orange-400"
          aria-hidden="true"
        />
        <div>
          <p class="font-display text-base font-semibold">
            Dokumen tidak dapat dimuat
          </p>
          <p class="mt-1 max-w-md text-sm leading-relaxed text-white/60">
            {{ loadError }}
          </p>
        </div>
        <BaseButton variant="inverse" icon="i-lucide-refresh-cw" @click="loadDocument">
          Coba Lagi
        </BaseButton>
      </div>

      <div
        v-else
        ref="scrollArea"
        class="relative flex-1 overflow-auto bg-charcoal-900"
        @scroll.passive="scheduleCurrentPageUpdate"
      >
        <div
          ref="pageStage"
          class="mx-auto flex w-full flex-col items-center gap-6 px-3 py-6 sm:px-6"
        >
          <LegalPdfPage
            v-for="pageNumber in pages"
            :key="pageNumber"
            :pdf-document="pdfDocument"
            :page-number="pageNumber"
            :total-pages="totalPages"
            :scale="effectiveScale"
            :base-width="pageSizeFor(pageNumber).width"
            :base-height="pageSizeFor(pageNumber).height"
            :scroll-root="scrollArea"
          />
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-charcoal-200 bg-white px-3 py-2 text-[11px] text-charcoal-500 sm:px-4">
        <p class="truncate">
          <span class="font-semibold text-navy-900">{{ currentGroup.title }}</span>
          <span class="mx-1.5 text-charcoal-300">·</span>
          Halaman {{ currentPage }} dari {{ totalPages }}
        </p>
        <p class="tabular-nums">
          {{ zoomLabel }}
        </p>
      </div>
    </div>
  </div>
</template>
