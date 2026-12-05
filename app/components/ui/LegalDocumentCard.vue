<script setup lang="ts">
import type { LegalDocumentItem } from '~/data/legal-documents'

const props = defineProps<{
  document: LegalDocumentItem
}>()

const emit = defineEmits<{
  preview: [document: LegalDocumentItem]
}>()

const primaryValue = computed(
  () => props.document.status ?? props.document.documentNumber,
)
</script>

<template>
  <article class="flex h-full flex-col border border-charcoal-200 bg-white p-6">
    <div class="flex size-11 items-center justify-center border border-charcoal-200 bg-charcoal-50 text-navy-700">
      <UIcon :name="document.icon" class="size-5" aria-hidden="true" />
    </div>

    <h3 class="mt-5 font-display text-lg font-bold tracking-tight text-navy-900 sm:text-xl">
      {{ document.title }}
    </h3>
    <p class="mt-1 min-h-10 text-sm leading-snug text-charcoal-500">
      {{ document.subtitle }}
    </p>

    <dl class="mt-5 space-y-4 border-t border-charcoal-200 pt-5">
      <div>
        <dt class="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-500">
          {{ document.documentNumberLabel }}
        </dt>
        <dd class="mt-1.5 break-words text-sm font-bold leading-snug text-navy-900">
          {{ primaryValue }}
        </dd>
      </div>

      <div>
        <dt class="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-500">
          Tanggal
        </dt>
        <dd class="mt-1.5 text-sm font-bold leading-snug text-navy-900">
          {{ document.issueDate }}
        </dd>
      </div>
    </dl>

    <div class="mt-auto pt-6">
      <p class="min-h-11 text-[13px] leading-relaxed text-charcoal-500">
        {{ document.description }}
      </p>

      <BaseButton
        variant="outline"
        size="sm"
        block
        icon="i-lucide-file-search"
        class="mt-5"
        aria-haspopup="dialog"
        :aria-label="`Lihat dokumen ${document.title}`"
        @click="emit('preview', document)"
      >
        Lihat Dokumen
      </BaseButton>
    </div>
  </article>
</template>
