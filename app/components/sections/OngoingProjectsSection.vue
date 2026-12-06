<script setup lang="ts">
import { ongoingProjects, type OngoingProject } from '~/data/ongoing-projects'

const galleryOpen = ref(false)
const selectedProject = ref<OngoingProject | null>(null)

function openGallery(project: OngoingProject) {
  selectedProject.value = project
  galleryOpen.value = true
}
</script>

<template>
  <section id="proyek" class="section-y relative scroll-mt-24 overflow-hidden bg-navy-950 text-white">
    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -right-24 top-10 size-64 rounded-full bg-orange-500/10 blur-3xl"
      aria-hidden="true"
    />

    <AppContainer class="relative">
      <SectionHeading
        eyebrow="05 / Proyek Berjalan"
        eyebrow-line
        tone="dark"
        title="Proyek yang Sedang Berjalan."
        description="Dokumentasi progres proyek PT Mahakarya Bangunan Nusantara yang saat ini sedang dikerjakan."
        as="h2"
        class="max-w-2xl"
      />

      <div
        v-if="ongoingProjects.length > 0"
        class="mt-10 grid gap-6 md:grid-cols-2 lg:gap-7"
      >
        <OngoingProjectCard
          v-for="project in ongoingProjects"
          :key="project.id"
          :project="project"
          @open="openGallery"
        />
      </div>

      <ProjectGalleryModal
        v-model:open="galleryOpen"
        :project="selectedProject"
      />
    </AppContainer>
  </section>
</template>
