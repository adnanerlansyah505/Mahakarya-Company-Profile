<script setup lang="ts">
type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4'

interface Props {
  eyebrow?: string
  title: string
  description?: string
  as?: HeadingTag
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
}

const props = withDefaults(defineProps<Props>(), {
  as: 'h2',
  align: 'left',
  tone: 'light',
})

const headingSizes: Record<HeadingTag, string> = {
  h1: 'text-4xl leading-[1.08] sm:text-5xl lg:text-6xl',
  h2: 'text-3xl leading-[1.12] sm:text-4xl lg:text-5xl',
  h3: 'text-2xl leading-tight sm:text-3xl',
  h4: 'text-xl leading-tight sm:text-2xl',
}

const isDark = computed(() => props.tone === 'dark')
const isCentered = computed(() => props.align === 'center')

const eyebrowClass = computed(() =>
  isDark.value ? 'text-safety-400' : 'text-orange-700',
)

const titleClass = computed(() =>
  isDark.value ? 'text-white' : 'text-navy-900',
)

const descriptionClass = computed(() =>
  isDark.value ? 'text-navy-100' : 'text-charcoal-600',
)
</script>

<template>
  <div :class="isCentered ? 'text-center' : undefined">
    <p
      v-if="eyebrow"
      class="mb-3 text-xs font-semibold uppercase tracking-[0.16em]"
      :class="eyebrowClass"
    >
      {{ eyebrow }}
    </p>

    <component
      :is="as"
      class="font-display font-bold tracking-tight"
      :class="[headingSizes[as], titleClass]"
    >
      {{ title }}
    </component>

    <p
      v-if="description"
      class="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
      :class="[descriptionClass, isCentered ? 'mx-auto' : undefined]"
    >
      {{ description }}
    </p>
  </div>
</template>
