<script setup lang="ts">
import type { OngoingProject } from '~/data/ongoing-projects'

interface Props {
  open: boolean
  project: OngoingProject | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const isOpen = computed({
  get: () => props.open,
  set: (value: boolean) => emit('update:open', value),
})

const activeIndex = ref(0)

const images = computed(() => props.project?.images ?? [])
const currentIndex = computed(() =>
  Math.min(activeIndex.value, Math.max(images.value.length - 1, 0)),
)
const activeImage = computed(() => images.value[currentIndex.value] ?? null)

function resetGallery() {
  activeIndex.value = 0
}

function selectImage(index: number) {
  if (index >= 0 && index < images.value.length) {
    activeIndex.value = index
  }
}

function previousImage() {
  if (images.value.length < 2) {
    return
  }

  activeIndex.value =
    (currentIndex.value - 1 + images.value.length) % images.value.length
}

function nextImage() {
  if (images.value.length < 2) {
    return
  }

  activeIndex.value = (currentIndex.value + 1) % images.value.length
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    previousImage()
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    nextImage()
  }
}

function closeGallery() {
  isOpen.value = false
}

watch(
  () => props.open,
  (open) => {
    if (typeof window === 'undefined') {
      return
    }

    if (open) {
      resetGallery()
      window.addEventListener('keydown', handleKeydown)
    } else {
      window.removeEventListener('keydown', handleKeydown)
    }
  },
)

watch(
  () => props.project?.id,
  () => resetGallery(),
)

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <UModal
    v-model:open="isOpen"
    :title="project?.title || 'Galeri Proyek'"
    :description="project?.category"
    :ui="{
      content: 'max-w-5xl max-h-[94dvh]',
      body: 'p-0 sm:p-0 overflow-hidden',
      footer: 'flex-wrap items-center justify-end gap-2 p-4 sm:px-6',
    }"
  >
    <template #body>
      <div v-if="project && activeImage" class="bg-navy-950">
        <div
          class="relative flex items-center justify-center bg-navy-950 p-4 sm:p-6"
          :style="{ height: 'min(60dvh, 680px)', minHeight: '300px' }"
        >
          <img
            :key="activeImage.src"
            :src="activeImage.src"
            :alt="activeImage.alt"
            decoding="async"
            class="max-h-full max-w-full object-contain"
          >

          <button
            v-if="images.length > 1"
            type="button"
            class="absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/80 text-white backdrop-blur transition-colors hover:bg-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:left-4"
            aria-label="Gambar sebelumnya"
            @click="previousImage"
          >
            <UIcon name="i-lucide-chevron-left" class="size-5" aria-hidden="true" />
          </button>

          <button
            v-if="images.length > 1"
            type="button"
            class="absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/80 text-white backdrop-blur transition-colors hover:bg-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:right-4"
            aria-label="Gambar berikutnya"
            @click="nextImage"
          >
            <UIcon name="i-lucide-chevron-right" class="size-5" aria-hidden="true" />
          </button>

          <div
            class="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-navy-950/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur"
            aria-live="polite"
          >
            {{ currentIndex + 1 }} / {{ images.length }}
          </div>
        </div>

        <div
          v-if="images.length > 1"
          class="flex gap-2 overflow-x-auto border-t border-white/10 bg-navy-950 p-3 sm:p-4"
        >
          <button
            v-for="(image, index) in images"
            :key="image.src"
            type="button"
            class="relative size-16 shrink-0 overflow-hidden rounded-md border-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            :class="index === currentIndex
              ? 'border-orange-400 opacity-100'
              : 'border-white/15 opacity-60 hover:opacity-100'"
            :aria-label="`Lihat gambar ${index + 1} dari ${images.length}`"
            @click="selectImage(index)"
          >
            <img
              :src="image.src"
              alt=""
              loading="lazy"
              decoding="async"
              class="size-full object-cover"
            >
          </button>
        </div>
      </div>

      <div v-else class="p-6 text-sm leading-relaxed text-charcoal-600 sm:p-8">
        Gambar proyek tidak tersedia saat ini.
      </div>
    </template>

    <template #footer>
      <p class="mr-auto hidden text-xs text-charcoal-500 sm:block">
        Gunakan tombol panah untuk berpindah gambar.
      </p>
      <BaseButton variant="ghost" @click="closeGallery">
        Tutup
      </BaseButton>
    </template>
  </UModal>
</template>
