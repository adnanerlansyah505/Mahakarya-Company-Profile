<script setup lang="ts">
import { services } from '~/data/services'
</script>

<template>
  <section id="layanan" class="section-y scroll-mt-24 bg-offwhite">
    <AppContainer>
      <div class="max-w-2xl">
        <SectionHeading
          eyebrow="02 / Layanan"
          title="Solusi Konstruksi untuk Berbagai Kebutuhan."
          description="Layanan kami mencakup pekerjaan konstruksi, infrastruktur, instalasi, hingga perencanaan arsitektural untuk mendukung kebutuhan proyek secara menyeluruh."
          as="h2"
        />
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4 xl:gap-7">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :service="service"
        />
      </div>
    </AppContainer>
  </section>
</template>
