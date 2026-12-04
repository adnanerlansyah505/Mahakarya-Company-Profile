<script setup lang="ts">
useSeoMeta({
  title: 'Syarat dan Ketentuan',
  description: 'Syarat dan ketentuan PT Mahakarya Bangunan Nusantara sedang disiapkan.',
})
</script>

<template>
  <section class="section-y bg-white">
    <AppContainer size="narrow">
      <SectionHeading
        eyebrow="Informasi Legal"
        title="Syarat dan Ketentuan"
        description="Halaman ini sedang disiapkan. Syarat dan ketentuan penggunaan situs akan dipublikasikan setelah dokumen resmi tersedia."
        as="h1"
      />

      <BaseCard class="mt-10">
        <p class="text-sm leading-relaxed text-charcoal-600">
          Informasi pada situs ini disediakan untuk keperluan pengenalan perusahaan. Ketentuan penggunaan yang lengkap akan ditambahkan setelah ditinjau dan disetujui oleh pihak perusahaan.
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
