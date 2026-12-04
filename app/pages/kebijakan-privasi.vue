<script setup lang="ts">
useSeoMeta({
  title: 'Kebijakan Privasi',
  description: 'Kebijakan privasi PT Mahakarya Bangunan Nusantara sedang disiapkan.',
})
</script>

<template>
  <section class="section-y bg-white">
    <AppContainer size="narrow">
      <SectionHeading
        eyebrow="Informasi Legal"
        title="Kebijakan Privasi"
        description="Halaman ini sedang disiapkan. Konten kebijakan privasi akan dipublikasikan setelah dokumen resmi tersedia."
        as="h1"
      />

      <BaseCard class="mt-10">
        <p class="text-sm leading-relaxed text-charcoal-600">
          PT Mahakarya Bangunan Nusantara berkomitmen untuk menangani informasi secara bertanggung jawab. Dokumen kebijakan privasi lengkap akan ditambahkan sebelum fitur pengumpulan data pribadi diaktifkan.
        </p>
        <div class="mt-6">
          <BaseButton to="/" variant="outline" icon="i-lucide-arrow-left">
            Kembali ke Beranda
          </BaseButton>
        </div>
      </BaseCard>
    </AppContainer>
  </section>
</template>
