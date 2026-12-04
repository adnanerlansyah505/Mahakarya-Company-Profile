<script setup lang="ts">
interface Props {
  hoverable?: boolean
}

withDefaults(defineProps<Props>(), {
  hoverable: false,
})
</script>

<template>
  <UCard
    variant="outline"
    class="rounded-2xl bg-white ring-charcoal-200/80 shadow-card"
    :class="hoverable ? 'transition-shadow duration-300 ease-out hover:shadow-card-hover' : undefined"
  >
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>

    <slot />

    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </UCard>
</template>
