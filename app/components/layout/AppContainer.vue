<script setup lang="ts">
interface Props {
  size?: 'default' | 'narrow' | 'wide'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'default',
})

const sizeClass = computed(() => {
  if (props.size === 'narrow') {
    return 'max-w-narrow'
  }

  if (props.size === 'wide') {
    return 'max-w-wide'
  }

  return undefined
})
</script>

<template>
  <UContainer :class="sizeClass">
    <slot />
  </UContainer>
</template>
