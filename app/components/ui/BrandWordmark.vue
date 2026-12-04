<script setup lang="ts">
interface Props {
  tone?: 'light' | 'dark'
  showTagline?: boolean
}

withDefaults(defineProps<Props>(), {
  tone: 'light',
  showTagline: false,
})
</script>

<template>
  <div class="min-w-0">
    <p
      class="font-display text-sm font-bold leading-[1.1] tracking-tight sm:text-[15px]"
      :class="tone === 'dark' ? 'text-white' : 'text-navy-900'"
    >
      <span class="block">PT Mahakarya</span>
      <span class="block">Bangunan Nusantara</span>
    </p>
    <p
      v-if="showTagline"
      class="mt-1.5 text-[11px] leading-snug"
      :class="tone === 'dark' ? 'text-navy-100' : 'text-charcoal-600'"
    >
      Konstruksi • Infrastruktur • Arsitektural
    </p>
  </div>
</template>
