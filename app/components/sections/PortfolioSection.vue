<script setup lang="ts">
import { portfolioItems } from '~/data/portfolio'

const { published } = useDemoContent()
const visibleItems = computed(() => published(portfolioItems))
</script>

<template>
  <section id="portofolio" class="section-y scroll-mt-24 bg-white">
    <AppContainer>
      <SectionHeading
        eyebrow="04 / Portofolio"
        title="Dokumentasi dan Portofolio Proyek."
        description="Dokumentasi proyek yang dikerjakan PT Mahakarya Bangunan Nusantara, mencakup konstruksi, infrastruktur, instalasi, serta layanan arsitektural."
        as="h2"
        class="max-w-2xl"
      />

      <div v-if="visibleItems.length > 0" class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <PortfolioCard
          v-for="item in visibleItems"
          :key="item.id"
          :item="item"
        />
      </div>

      <div v-else class="mt-10">
        <EmptyStateCard
          icon="i-lucide-folder-open"
          title="Portofolio proyek akan segera tersedia."
          description="Dokumentasi proyek akan ditampilkan setelah tersedia dan disetujui untuk dipublikasikan."
        />
      </div>
    </AppContainer>
  </section>
</template>