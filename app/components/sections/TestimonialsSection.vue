<script setup lang="ts">
import { testimonials } from '~/data/testimonials'

const { published } = useDemoContent()
const visibleItems = computed(() => published(testimonials))
</script>

<template>
  <section id="testimoni" class="section-y scroll-mt-24 bg-offwhite">
    <AppContainer>
      <SectionHeading
        eyebrow="05 / Testimoni"
        title="Kepercayaan Dibangun Melalui Kerja Sama."
        description="Umpan balik dari klien dan mitra yang turut berperan dalam setiap tahap perencanaan dan pelaksanaan pekerjaan."
        align="center"
        as="h2"
        class="mx-auto max-w-3xl"
      />

      <div v-if="visibleItems.length > 0" class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <BaseCard
          v-for="item in visibleItems"
          :key="item.id"
          class="flex h-full flex-col border-charcoal-200/80 bg-white"
          :ui="{ body: 'flex flex-1 flex-col p-6 text-center sm:p-8' }"
        >
          <div class="mx-auto flex size-12 items-center justify-center rounded-full bg-orange-50 text-orange-700 ring-1 ring-orange-100">
            <UIcon name="i-lucide-quote" class="size-6" />
          </div>

          <blockquote class="mt-5 flex-1 text-base leading-relaxed text-charcoal-700">
            “{{ item.quote }}”
          </blockquote>

          <div class="mt-6 border-t border-charcoal-200/70 pt-5">
            <div class="mx-auto flex size-10 items-center justify-center rounded-full bg-navy-50 text-navy-600 ring-1 ring-navy-100">
              <UIcon name="i-lucide-user" class="size-5" />
            </div>
            <p class="mt-3 font-display text-sm font-semibold text-navy-900">
              {{ item.attribution }}
            </p>
            <p class="mt-1 text-xs text-charcoal-500">
              {{ item.category }}
            </p>
          </div>
        </BaseCard>
      </div>

      <div v-else class="mt-10">
        <EmptyStateCard
          icon="i-lucide-message-square-quote"
          title="Testimoni akan segera tersedia."
          description="Umpan balik dari klien akan ditampilkan setelah tersedia dan disetujui untuk dipublikasikan."
        />
      </div>
    </AppContainer>
  </section>
</template>