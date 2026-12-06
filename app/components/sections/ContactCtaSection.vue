<script setup lang="ts">
import { site } from '~/data/site'

const primaryContactHref = computed(() => {
  if (site.emailUrl) return site.emailUrl
  if (site.phoneUrl) return site.phoneUrl
  if (site.whatsappUrl) return site.whatsappUrl
  return '#kontak-detail'
})

const primaryContactExternal = computed(() => primaryContactHref.value.startsWith('http'))

const whatsappHref = computed(() => site.whatsappUrl || '#kontak-detail')
const whatsappExternal = computed(() => whatsappHref.value.startsWith('http'))
</script>

<template>
  <section id="kontak" class="scroll-mt-24 overflow-hidden bg-navy-900 py-16 text-white sm:py-20 lg:py-24">
    <AppContainer>
      <div class="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden="true" />
        <div class="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-orange-500/10 blur-3xl" aria-hidden="true" />

        <div class="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-2xl">
            <p class="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
              <span class="h-px w-8 bg-orange-400" aria-hidden="true" />
              07 / Mulai Konsultasi
            </p>
            <h2 class="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Rencanakan Proyek Anda Bersama Kami.
            </h2>
            <p class="mt-5 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg">
              Diskusikan kebutuhan konstruksi, infrastruktur, instalasi, maupun arsitektural bersama tim kami. Kami siap membantu merencanakan langkah yang tepat.
            </p>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <BaseButton
              :to="primaryContactHref.startsWith('#') ? primaryContactHref : undefined"
              :href="!primaryContactHref.startsWith('#') ? primaryContactHref : undefined"
              :target="primaryContactExternal ? '_blank' : undefined"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
              class="w-full sm:w-auto"
            >
              Hubungi Kami
            </BaseButton>
            <BaseButton
              :to="whatsappHref.startsWith('#') ? whatsappHref : undefined"
              :href="!whatsappHref.startsWith('#') ? whatsappHref : undefined"
              :target="whatsappExternal ? '_blank' : undefined"
              variant="outline-light"
              size="lg"
              trailing-icon="i-lucide-message-circle"
              class="w-full sm:w-auto"
            >
              WhatsApp
            </BaseButton>
          </div>
        </div>

        <p v-if="!site.whatsappUrl && !site.emailUrl && !site.phoneUrl" class="relative mt-6 text-sm text-navy-200">
          Detail kontak resmi sedang disiapkan. Silakan lihat informasi kontak di bagian bawah halaman.
        </p>
      </div>
    </AppContainer>
  </section>
</template>
