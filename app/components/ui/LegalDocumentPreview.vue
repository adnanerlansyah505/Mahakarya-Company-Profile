<script setup lang="ts">
import type { LegalDocumentItem } from '~/data/legal-documents'

interface Props {
  open: boolean
  document: LegalDocumentItem | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const isOpen = computed({
  get: () => props.open,
  set: (value: boolean) => emit('update:open', value),
})

const isLoading = ref(false)
const previewError = ref<string | null>(null)
const iframeSrc = ref<string | null>(null)
const iframeReady = ref(false)

let activeRequest = 0
let loadTimeout: ReturnType<typeof setTimeout> | undefined

const hasApprovedPreview = computed(() =>
  Boolean(props.document?.approvedForPublic && props.document.publicPreviewPath),
)

const previewPath = computed(() => props.document?.publicPreviewPath ?? null)

const primaryValue = computed(
  () => props.document?.status ?? props.document?.documentNumber ?? '—',
)

const downloadFileName = computed(() =>
  props.document ? `${props.document.title}.pdf` : 'dokumen-legalitas.pdf',
)

function clearLoadTimeout() {
  if (loadTimeout) {
    clearTimeout(loadTimeout)
    loadTimeout = undefined
  }
}

function resetPreview() {
  activeRequest += 1
  clearLoadTimeout()
  isLoading.value = false
  previewError.value = null
  iframeSrc.value = null
  iframeReady.value = false
}

async function preparePreview() {
  resetPreview()
  const request = activeRequest
  const document = props.document

  if (!document || !document.approvedForPublic || !document.publicPreviewPath) {
    return
  }

  isLoading.value = true

  try {
    const response = await fetch(document.publicPreviewPath, { method: 'HEAD' })

    if (request !== activeRequest) {
      return
    }

    if (!response.ok) {
      previewError.value = 'Dokumen publik belum dapat diakses saat ini.'
      isLoading.value = false
      return
    }

    iframeSrc.value = document.publicPreviewPath
    loadTimeout = setTimeout(() => {
      if (request !== activeRequest || iframeReady.value) {
        return
      }

      previewError.value = 'Dokumen membutuhkan waktu terlalu lama untuk dimuat.'
      iframeSrc.value = null
      isLoading.value = false
    }, 15000)
  } catch {
    if (request !== activeRequest) {
      return
    }

    previewError.value = 'Dokumen publik belum dapat diakses saat ini.'
    isLoading.value = false
  }
}

function handleIframeLoad() {
  iframeReady.value = true
  isLoading.value = false
  clearLoadTimeout()
}

function handleIframeError() {
  clearLoadTimeout()
  iframeReady.value = false
  iframeSrc.value = null
  isLoading.value = false
  previewError.value = 'Dokumen tidak dapat ditampilkan oleh browser.'
}

function closePreview() {
  isOpen.value = false
}

watch(
  () => [props.open, props.document?.id] as const,
  ([open]) => {
    if (open) {
      void preparePreview()
    } else {
      resetPreview()
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  activeRequest += 1
  clearLoadTimeout()
})
</script>

<template>
  <UModal
    v-model:open="isOpen"
    :title="document?.title || 'Dokumen Legalitas'"
    :description="document?.subtitle"
    :ui="{
      content: 'max-w-5xl',
      body: 'p-0 sm:p-0',
      footer: 'flex-wrap justify-end gap-2 p-4 sm:px-6',
    }"
  >
    <template #body>
      <div v-if="document">
        <div v-if="hasApprovedPreview">
          <div
            v-if="previewError"
            class="flex min-h-56 flex-col items-center justify-center gap-3 border-b border-charcoal-200 bg-charcoal-50 px-6 py-10 text-center"
          >
            <UIcon
              name="i-lucide-circle-exclamation-point"
              class="size-7 text-orange-600"
              aria-hidden="true"
            />
            <div>
              <p class="font-display text-base font-semibold text-navy-900">
                Pratinjau dokumen tidak tersedia
              </p>
              <p class="mt-1 text-sm leading-relaxed text-charcoal-600">
                {{ previewError }}
              </p>
              <p class="mt-1 text-sm leading-relaxed text-charcoal-500">
                Ringkasan dokumen ditampilkan di bawah ini.
              </p>
            </div>
          </div>

          <div v-else class="relative h-[60vh] min-h-80 bg-charcoal-100">
            <div
              v-if="isLoading"
              class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/90"
              role="status"
              aria-live="polite"
            >
              <UIcon
                name="i-lucide-loader-circle"
                class="size-6 animate-spin text-orange-600"
                aria-hidden="true"
              />
              <p class="text-sm font-medium text-charcoal-600">
                Memuat dokumen...
              </p>
            </div>

            <iframe
              v-if="iframeSrc"
              :src="iframeSrc"
              :title="`Pratinjau PDF ${document.title}`"
              class="size-full border-0"
              @load="handleIframeLoad"
              @error="handleIframeError"
            />
          </div>
        </div>

        <div v-if="!hasApprovedPreview || previewError" class="p-6 sm:p-8">
          <div class="flex items-start gap-3 border border-charcoal-200 bg-charcoal-50 p-4">
            <UIcon
              :name="document.icon"
              class="mt-0.5 size-5 shrink-0 text-navy-700"
              aria-hidden="true"
            />
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-500">
                Ringkasan Dokumen
              </p>
              <p class="mt-1 text-sm leading-relaxed text-charcoal-600">
                {{ document.subtitle }}
              </p>
            </div>
          </div>

          <dl class="mt-6 grid gap-3 sm:grid-cols-2">
            <div class="border border-charcoal-200 bg-white p-4">
              <dt class="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-500">
                {{ document.documentNumberLabel }}
              </dt>
              <dd class="mt-1.5 break-words text-sm font-bold leading-snug text-navy-900">
                {{ primaryValue }}
              </dd>
            </div>

            <div class="border border-charcoal-200 bg-white p-4">
              <dt class="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-500">
                Tanggal
              </dt>
              <dd class="mt-1.5 text-sm font-bold leading-snug text-navy-900">
                {{ document.issueDate }}
              </dd>
            </div>
          </dl>

          <p class="mt-5 text-sm leading-relaxed text-charcoal-600">
            {{ document.description }}
          </p>

          <div class="mt-6 border-l-2 border-orange-500 bg-orange-50/60 px-4 py-3">
            <p class="text-sm leading-relaxed text-charcoal-700">
              <template v-if="hasApprovedPreview">
                Pratinjau PDF tidak dapat ditampilkan saat ini. Ringkasan dokumen ditampilkan sebagai alternatif.
              </template>
              <template v-else>
                Dokumen asli tidak ditampilkan untuk melindungi data pribadi dan informasi yang belum disetujui untuk publikasi. Ringkasan ini disediakan sebagai informasi awal.
              </template>
            </p>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <BaseButton variant="ghost" @click="closePreview">
        Tutup
      </BaseButton>

      <BaseButton
        v-if="hasApprovedPreview && previewPath"
        :href="previewPath"
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
        icon="i-lucide-external-link"
      >
        Buka di Tab Baru
      </BaseButton>

      <BaseButton
        v-if="hasApprovedPreview && previewPath"
        :href="previewPath"
        :download="downloadFileName"
        variant="primary"
        icon="i-lucide-download"
      >
        Unduh Dokumen
      </BaseButton>
    </template>
  </UModal>
</template>
