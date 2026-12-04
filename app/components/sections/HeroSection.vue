<script setup lang="ts">
import { site } from "~/data/site";
import { scrollToHash } from "~/composables/useLandingPage";

function handleAnchor(event: MouseEvent, hash: string) {
    event.preventDefault();
    scrollToHash(hash);
    history.replaceState(null, "", hash);
}
</script>

<template>
    <section
        id="beranda"
        class="relative scroll-mt-24 overflow-hidden bg-navy-900 text-white"
    >
        <div class="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
            <img
                src="/images/hero/hero-building.webp"
                alt="Gedung modern dengan struktur arsitektural kontemporer"
                width="3000"
                height="2880"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                class="size-full object-cover"
            />
            <div
                class="absolute inset-0 bg-gradient-to-r from-navy-900/25 via-transparent to-transparent"
            />
            <!-- <div class="absolute bottom-5 left-5 rounded-md bg-navy-950/55 px-3 py-2 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-sm">
        Foto ilustrasi proyek konstruksi
      </div> -->
        </div>

        <AppContainer class="relative">
            <div
                class="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2 lg:items-center"
            >
                <div class="relative py-14 sm:py-16 lg:py-20 lg:pr-12 xl:pr-16">
                    <div class="max-w-xl">
                        <p
                            class="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-orange-300"
                        >
                            <span
                                class="h-px w-8 bg-orange-400"
                                aria-hidden="true"
                            />
                            Construction • Infrastructure • Architecture
                        </p>

                        <h1
                            class="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance text-white sm:text-5xl"
                        >
                            Solusi Konstruksi, Infrastruktur, dan Arsitektural
                            untuk Beragam Kebutuhan.
                        </h1>

                        <p
                            class="mt-5 font-display text-xl font-semibold leading-snug text-orange-300 sm:text-2xl"
                        >
                            {{ site.tagline }}
                        </p>

                        <p
                            class="mt-6 max-w-lg text-base leading-relaxed text-navy-100 sm:text-lg"
                        >
                            PT Mahakarya Bangunan Nusantara mendukung kebutuhan
                            pembangunan melalui layanan konstruksi,
                            infrastruktur, instalasi, dan arsitektural dengan
                            pendekatan yang terencana dan profesional.
                        </p>

                        <div
                            class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                        >
                            <BaseButton
                                to="#kontak"
                                size="lg"
                                trailing-icon="i-lucide-arrow-right"
                                class="w-full sm:w-auto"
                                @click="handleAnchor($event, '#kontak')"
                            >
                                Konsultasikan Proyek
                            </BaseButton>
                            <BaseButton
                                to="#portofolio"
                                variant="outline-light"
                                size="lg"
                                trailing-icon="i-lucide-arrow-right"
                                class="w-full sm:w-auto"
                                @click="handleAnchor($event, '#portofolio')"
                            >
                                Lihat Portofolio
                            </BaseButton>
                        </div>

                        <a
                            href="#tentang"
                            class="mt-10 inline-flex items-center gap-3 text-sm font-medium text-navy-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400"
                            @click="handleAnchor($event, '#tentang')"
                        >
                            <span
                                class="flex size-9 items-center justify-center rounded-full border border-white/20"
                            >
                                <UIcon
                                    name="i-lucide-arrow-down"
                                    class="size-4"
                                />
                            </span>
                            Jelajahi Halaman
                        </a>
                    </div>
                </div>

                <div class="hidden lg:block" aria-hidden="true" />
            </div>
        </AppContainer>

        <div class="relative min-h-[320px] sm:min-h-[420px] lg:hidden">
            <img
                src="/images/hero/hero-building.webp"
                alt="Gedung modern dengan struktur arsitektural kontemporer"
                width="3000"
                height="2880"
                loading="eager"
                decoding="async"
                class="absolute inset-0 size-full object-cover"
            />
            <div
                class="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent"
            />
            <!-- <div class="absolute bottom-4 left-4 rounded-md bg-navy-950/55 px-3 py-2 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-sm">
        Foto ilustrasi proyek konstruksi
      </div> -->
        </div>
    </section>
</template>
