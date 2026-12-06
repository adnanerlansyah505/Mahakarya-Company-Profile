<script setup lang="ts">
import { site } from '~/data/site'

useSeoMeta({
  title: 'Beranda',
  description:
    'PT Mahakarya Bangunan Nusantara adalah perusahaan konstruksi di Bekasi yang melayani konstruksi bangunan, infrastruktur, instalasi plumbing dan elektrikal, serta layanan arsitektural.',
  ogTitle: 'PT Mahakarya Bangunan Nusantara',
  ogDescription:
    'Solusi konstruksi, infrastruktur, instalasi, dan arsitektural untuk beragam kebutuhan proyek.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

useHead({
  htmlAttrs: {
    lang: 'id',
  },
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: site.legalName,
        description: site.description,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bekasi',
          addressRegion: 'Jawa Barat',
          addressCountry: 'ID',
        },
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <AboutSection />
    <LegalitiesSection />
    <ServicesSection />
    <!-- <CoverageSection /> -->
    <PortfolioSection />
    <OngoingProjectsSection />
    <TestimonialsSection />
    <ContactCtaSection />
  </div>
</template>
