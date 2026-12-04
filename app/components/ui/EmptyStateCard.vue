<script setup lang="ts">
interface Props {
  icon?: string
  title: string
  description: string
}

withDefaults(defineProps<Props>(), {
  icon: 'i-lucide-image-off',
})
</script>

<template>
  <BaseCard class="border-dashed bg-white/70">
    <div class="mx-auto flex max-w-xl flex-col items-center px-4 py-8 text-center sm:py-10">
      <div class="flex size-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-600 ring-1 ring-navy-100">
        <UIcon :name="icon" class="size-7" />
      </div>
      <h3 class="mt-5 font-display text-xl font-bold tracking-tight text-navy-900">
        {{ title }}
      </h3>
      <p class="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
        {{ description }}
      </p>
      <div v-if="$slots.actions" class="mt-6">
        <slot name="actions" />
      </div>
    </div>
  </BaseCard>
</template>
