<script setup lang="ts">
type ButtonVariantName
  = | 'primary'
    | 'secondary'
    | 'outline'
    | 'outline-light'
    | 'ghost'
    | 'link'
    | 'inverse'

type ButtonSizeName = 'sm' | 'md' | 'lg'

interface Props {
  variant?: ButtonVariantName
  size?: ButtonSizeName
  block?: boolean
  loading?: boolean
  disabled?: boolean
  to?: string
  href?: string
  target?: string
  type?: 'button' | 'submit' | 'reset'
  icon?: string
  trailingIcon?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  block: false,
  loading: false,
  disabled: false,
})

const variantConfig = {
  primary: {
    color: 'primary',
    variant: 'solid',
    // Navy text keeps the orange CTA at AA contrast; white on #F28C28 fails WCAG.
    class: 'text-navy-950 hover:text-navy-950 active:text-navy-950',
  },
  secondary: {
    color: 'secondary',
    variant: 'solid',
    class: '',
  },
  outline: {
    color: 'secondary',
    variant: 'outline',
    class: '',
  },
  'outline-light': {
    color: 'neutral',
    variant: 'ghost',
    class: 'ring-1 ring-inset ring-white/40 text-white hover:bg-white/10 hover:text-white active:bg-white/15',
  },
  ghost: {
    color: 'neutral',
    variant: 'ghost',
    class: '',
  },
  link: {
    color: 'primary',
    variant: 'link',
    class: 'text-orange-700 hover:text-orange-800',
  },
  inverse: {
    color: 'neutral',
    variant: 'solid',
    class: 'bg-white text-navy-900 hover:bg-offwhite active:bg-offwhite',
  },
} as const

const sizeClasses: Record<ButtonSizeName, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
}

const resolved = computed(() => variantConfig[props.variant])
const classes = computed(() => [
  'font-semibold',
  sizeClasses[props.size],
  resolved.value.class,
])
</script>

<template>
  <UButton
    :color="resolved.color"
    :variant="resolved.variant"
    :size="size"
    :block="block"
    :loading="loading"
    :disabled="disabled"
    :to="to"
    :href="href"
    :target="target"
    :type="type"
    :icon="icon"
    :trailing-icon="trailingIcon"
    :class="classes"
  >
    <slot />
  </UButton>
</template>
