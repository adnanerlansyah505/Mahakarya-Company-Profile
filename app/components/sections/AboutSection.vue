<script setup lang="ts">
import { companyFacts, site } from "~/data/site";
</script>

<template>
    <section id="tentang" class="section-y scroll-mt-24 bg-white">
        <AppContainer>
            <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div class="relative">
                    <div
                        class="absolute -left-3 -top-3 hidden h-24 w-24 bg-orange-500/15 sm:block"
                        aria-hidden="true"
                    />
                    <div
                        class="absolute -bottom-3 -right-3 hidden h-24 w-24 border border-navy-200 sm:block"
                        aria-hidden="true"
                    />
                    <div
                        class="relative overflow-hidden rounded-2xl bg-charcoal-100 shadow-card"
                    >
                        <img
                            src="/images/about/company-profile.webp"
                            alt="Bangunan modern yang merepresentasikan layanan konstruksi dan arsitektural"
                            width="2496"
                            height="1840"
                            loading="lazy"
                            decoding="async"
                            class="aspect-[4/3] w-full object-cover"
                        />
                    </div>
                </div>

                <div>
                    <SectionHeading
                        eyebrow="01 / Tentang Kami"
                        title="Membangun dengan Perencanaan dan Kolaborasi."
                        as="h2"
                    />

                    <div
                        class="mt-6 space-y-4 text-base leading-relaxed text-charcoal-600"
                    >
                        <p>
                            PT Mahakarya Bangunan Nusantara adalah perseroan
                            terbatas yang berkedudukan di {{ site.domicile }}.
                            {{ companyFacts.legalBasis }}
                        </p>
                        <p>
                            {{ companyFacts.scope }} Kami berupaya menghadirkan
                            layanan yang terencana, terkoordinasi, dan sesuai
                            kebutuhan setiap klien.
                        </p>
                    </div>

                    <div
                        class="mt-8 rounded-2xl border border-charcoal-200 bg-offwhite p-6"
                    >
                        <p
                            class="text-xs font-semibold uppercase tracking-[0.16em] text-orange-700"
                        >
                            Visi <span class="text-charcoal-400">(usulan)</span>
                        </p>
                        <p
                            class="mt-3 text-base leading-relaxed text-charcoal-700"
                        >
                            “{{ site.vision }}”
                        </p>
                    </div>

                    <div class="mt-8">
                        <a
                            href="#kontak"
                            class="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 transition-colors hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                        >
                            Kenali Perusahaan Kami
                            <UIcon name="i-lucide-arrow-right" class="size-4" />
                        </a>
                    </div>
                </div>
            </div>
        </AppContainer>
    </section>
</template>
