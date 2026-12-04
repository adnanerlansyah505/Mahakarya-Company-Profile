<script setup lang="ts">
import { coverageNotes } from '~/data/site'
</script>

<template>
  <section id="area-layanan" class="section-y scroll-mt-24 overflow-hidden bg-navy-900 text-white">
    <AppContainer>
      <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="03 / Area Layanan"
            title="Menjangkau Berbagai Kebutuhan Pembangunan."
            description="Kami mendukung kebutuhan proyek di berbagai lokasi sesuai ruang lingkup dan kesepakatan pekerjaan. Detail jangkauan layanan dapat dikonfirmasi sesuai kebutuhan Anda."
            tone="dark"
            as="h2"
          />

          <div class="mt-8">
            <BaseButton to="#kontak" variant="outline-light" trailing-icon="i-lucide-arrow-right">
              Tanyakan Area Layanan
            </BaseButton>
          </div>

          <p class="mt-6 text-sm text-navy-200">
            {{ coverageNotes.disclaimer }}
          </p>
        </div>

        <div class="relative">
          <div class="rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
            <div class="relative overflow-hidden rounded-2xl bg-navy-950/40">
              <svg
                viewBox="0 0 720 520"
                class="block h-auto w-full"
                role="img"
                aria-label="Peta jangkauan layanan pembangunan"
              >
                <defs>
                  <pattern id="coverage-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                    <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(163,186,210,0.18)" stroke-width="1" />
                  </pattern>
                  <radialGradient id="coverage-glow" cx="50%" cy="45%" r="60%">
                    <stop offset="0%" stop-color="rgba(245,162,73,0.25)" />
                    <stop offset="100%" stop-color="rgba(245,162,73,0)" />
                  </radialGradient>
                </defs>

                <rect width="720" height="520" fill="#122842" />
                <rect width="720" height="520" fill="url(#coverage-grid)" />
                <rect width="720" height="520" fill="url(#coverage-glow)" />

                <g stroke="rgba(163,186,210,0.35)" stroke-width="1.2" fill="none">
                  <path d="M90 100h250v150H90z" />
                  <path d="M390 130h220v170H390z" />
                  <path d="M170 300h260v150H170z" />
                  <path d="M215 175h120M215 210h90M450 190h110M450 225h80M240 360h130M240 395h100" />
                </g>

                <g stroke="rgba(245,162,73,0.45)" stroke-width="1.5" stroke-dasharray="6 8" fill="none">
                  <ellipse cx="360" cy="255" rx="220" ry="150" />
                  <ellipse cx="360" cy="255" rx="120" ry="82" />
                </g>

                <g fill="none" stroke="rgba(201,216,231,0.35)" stroke-width="1.2">
                  <path d="M140 255c50-70 130-105 220-105s170 35 220 105" />
                  <path d="M140 255c50 70 130 105 220 105s170-35 220-105" />
                  <path d="M360 120v270" />
                </g>

                <g>
                  <circle cx="360" cy="255" r="10" fill="#F5A249" />
                  <circle cx="360" cy="255" r="22" fill="none" stroke="rgba(245,162,73,0.55)" stroke-width="1.5" />
                  <circle cx="215" cy="175" r="5" fill="#F4C542" />
                  <circle cx="505" cy="200" r="5" fill="#F4C542" />
                  <circle cx="300" cy="360" r="5" fill="#F4C542" />
                  <circle cx="470" cy="360" r="5" fill="#A3BAD2" />
                  <circle cx="170" cy="325" r="5" fill="#A3BAD2" />
                </g>

                <g font-family="Inter, ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#D5DAE1">
                  <text x="382" y="248">{{ coverageNotes.primaryLabel }}</text>
                  <text x="382" y="392">{{ coverageNotes.secondaryLabel }}</text>
                </g>

                <g fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)">
                  <rect x="28" y="430" width="190" height="58" rx="10" />
                  <rect x="502" y="32" width="190" height="58" rx="10" />
                </g>
                <g font-family="Inter, ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#A3BAD2">
                  <text x="46" y="454">Koordinasi proyek</text>
                  <text x="46" y="474">sesuai kebutuhan klien</text>
                  <text x="520" y="56">Perencanaan &amp; pelaksanaan</text>
                  <text x="520" y="76">berbasis lingkup kerja</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
