<script setup lang="ts">
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'

interface Props {
  pdfDocument: PDFDocumentProxy | null
  pageNumber: number
  totalPages: number
  scale: number
  baseWidth: number
  baseHeight: number
  scrollRoot?: HTMLElement | null
}

const props = withDefaults(defineProps<Props>(), {
  scrollRoot: null,
})

const wrapper = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const isVisible = ref(false)
const isRendering = ref(false)
const hasRendered = ref(false)
const renderError = ref<string | null>(null)

let observer: IntersectionObserver | null = null
let renderTask: RenderTask | null = null
let renderGeneration = 0
let renderTimer: ReturnType<typeof setTimeout> | undefined

const wrapperStyle = computed(() => ({
  width: `${Math.max(1, props.baseWidth * props.scale)}px`,
}))

const aspectStyle = computed(() => ({
  aspectRatio: `${props.baseWidth} / ${props.baseHeight}`,
}))

function clearRenderTimer() {
  if (renderTimer) {
    clearTimeout(renderTimer)
    renderTimer = undefined
  }
}

function setupObserver() {
  observer?.disconnect()
  observer = null

  if (!props.pdfDocument || !wrapper.value) {
    return
  }

  if (typeof IntersectionObserver === 'undefined') {
    isVisible.value = true
    void renderPage()
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(entry => entry.isIntersecting)) {
        return
      }

      isVisible.value = true
      observer?.disconnect()
      observer = null
      void renderPage()
    },
    {
      root: props.scrollRoot ?? null,
      rootMargin: '700px 0px',
      threshold: 0.01,
    },
  )

  observer.observe(wrapper.value)
}

async function renderPage() {
  if (!props.pdfDocument || !canvas.value || !isVisible.value) {
    return
  }

  const generation = ++renderGeneration
  const previousRenderTask = renderTask
  renderTask = null

  if (previousRenderTask) {
    previousRenderTask.cancel()
    await previousRenderTask.promise.catch(() => undefined)
  }

  if (generation !== renderGeneration) {
    return
  }

  isRendering.value = true
  renderError.value = null

  try {
    const page = await props.pdfDocument.getPage(props.pageNumber)
    const canvasElement = canvas.value

    if (generation !== renderGeneration || !canvasElement) {
      return
    }

    const outputScale = Math.min(window.devicePixelRatio || 1, 2)
    const viewport = page.getViewport({
      scale: Math.max(0.1, props.scale) * outputScale,
    })
    const context = canvasElement.getContext('2d')

    if (!context) {
      throw new Error('Canvas context tidak tersedia.')
    }

    canvasElement.width = Math.floor(viewport.width)
    canvasElement.height = Math.floor(viewport.height)

    const task = page.render({
      canvas: canvasElement,
      canvasContext: context,
      viewport,
    })

    renderTask = task
    await task.promise

    if (generation !== renderGeneration) {
      return
    }

    hasRendered.value = true
  } catch (error) {
    if (
      error instanceof Error
      && (error.name === 'RenderingCancelledException'
        || error.message.toLowerCase().includes('cancel'))
    ) {
      return
    }

    console.error(`Gagal merender halaman ${props.pageNumber}`, error)
    renderError.value = `Halaman ${props.pageNumber} tidak dapat ditampilkan.`
  } finally {
    if (generation === renderGeneration) {
      isRendering.value = false
    }
  }
}

watch(
  () => props.scale,
  () => {
    if (!isVisible.value) {
      return
    }

    clearRenderTimer()
    renderTimer = setTimeout(() => {
      void renderPage()
    }, 120)
  },
)

watch(
  () => [props.pdfDocument, props.scrollRoot] as const,
  () => {
    setupObserver()
  },
  { flush: 'post' },
)

onMounted(() => {
  setupObserver()
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  clearRenderTimer()
  renderGeneration += 1
  renderTask?.cancel()
})
</script>

<template>
  <div
    ref="wrapper"
    :data-page-number="pageNumber"
    class="shrink-0"
    :style="wrapperStyle"
    role="group"
    :aria-label="`Halaman ${pageNumber} dari ${totalPages}`"
  >
    <div
      class="relative overflow-hidden bg-white shadow-[0_16px_48px_-18px_rgba(0,0,0,0.65)]"
      :style="aspectStyle"
    >
      <div
        v-if="!hasRendered && !renderError"
        class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white"
      >
        <UIcon
          v-if="isRendering"
          name="i-lucide-loader-circle"
          class="size-5 animate-spin text-orange-600"
          aria-hidden="true"
        />
        <UIcon
          v-else
          name="i-lucide-file-text"
          class="size-5 text-charcoal-300"
          aria-hidden="true"
        />
        <p class="text-xs text-charcoal-500">
          {{ isRendering ? `Memuat halaman ${pageNumber}...` : `Halaman ${pageNumber}` }}
        </p>
      </div>

      <div
        v-if="renderError"
        class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white p-6 text-center"
      >
        <UIcon
          name="i-lucide-circle-exclamation-point"
          class="size-6 text-orange-600"
          aria-hidden="true"
        />
        <p class="text-sm font-semibold text-navy-900">
          {{ renderError }}
        </p>
        <button
          type="button"
          class="border border-charcoal-300 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-charcoal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          @click="renderPage"
        >
          Coba lagi
        </button>
      </div>

      <canvas
        ref="canvas"
        class="absolute inset-0 block h-full w-full transition-opacity duration-200"
        :class="hasRendered ? 'opacity-100' : 'opacity-0'"
        :aria-label="`Halaman ${pageNumber} dari ${totalPages}`"
      />
    </div>

    <p class="mt-2 text-center text-[11px] text-white/55">
      Halaman {{ pageNumber }} dari {{ totalPages }}
    </p>
  </div>
</template>
