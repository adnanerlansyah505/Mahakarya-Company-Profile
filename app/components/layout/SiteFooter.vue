<script setup lang="ts">
import { footerServiceLinks, navItems } from '~/data/navigation'
import { site } from '~/data/site'
import { scrollToHash } from '~/composables/useLandingPage'

const route = useRoute()

const contactItems = computed(() => [
  {
    label: 'Alamat',
    value: site.address,
    href: site.mapsUrl || undefined,
    icon: 'i-lucide-map-pin',
  },
  {
    label: 'WhatsApp',
    value: site.whatsapp,
    href: site.whatsappUrl || undefined,
    icon: 'i-lucide-message-circle',
  },
  {
    label: 'Telepon',
    value: site.phone,
    href: site.phoneUrl || undefined,
    icon: 'i-lucide-phone',
  },
  {
    label: 'Email',
    value: site.email,
    href: site.emailUrl || undefined,
    icon: 'i-lucide-mail',
  },
])

async function handleNavClick(event: MouseEvent, to: string) {
  if (!to.startsWith('#') || route.path !== '/') {
    return
  }

  event.preventDefault()
  scrollToHash(to)
  history.replaceState(null, '', to)
}
</script>

<template>
  <footer class="border-t border-white/10 bg-navy-950 text-white">
    <AppContainer class="py-14 sm:py-16 lg:py-20">
      <div class="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_repeat(3,minmax(0,0.55fr))] lg:gap-12">
        <div>
          <BrandWordmark tone="dark" :show-tagline="true" />
          <p class="mt-6 max-w-md text-sm leading-relaxed text-navy-100 sm:text-base">
            {{ site.description }}
          </p>
          <p class="mt-6 text-sm text-navy-200">
            Berkantor di {{ site.domicile }}.
          </p>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.14em] text-white">Navigasi</p>
          <ul class="mt-5 space-y-3">
            <li v-for="item in navItems" :key="item.to">
              <a
                :href="item.to"
                class="text-sm text-navy-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400"
                @click="handleNavClick($event, item.to)"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.14em] text-white">Bidang Layanan</p>
          <ul class="mt-5 space-y-3">
            <li v-for="service in footerServiceLinks" :key="service">
              <a
                href="#layanan"
                class="text-sm text-navy-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400"
                @click="handleNavClick($event, '#layanan')"
              >
                {{ service }}
              </a>
            </li>
          </ul>
        </div>

        <div id="kontak-detail" class="scroll-mt-24">
          <p class="text-sm font-semibold uppercase tracking-[0.14em] text-white">Hubungi Kami</p>
          <ul class="mt-5 space-y-4">
            <li v-for="item in contactItems" :key="item.label" class="flex gap-3">
              <UIcon :name="item.icon" class="mt-0.5 size-4 shrink-0 text-safety-400" />
              <div class="min-w-0">
                <p class="text-xs font-medium uppercase tracking-[0.1em] text-navy-300">{{ item.label }}</p>
                <a
                  v-if="item.href"
                  :href="item.href"
                  class="mt-1 block text-sm text-navy-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400"
                  :target="item.href.startsWith('http') ? '_blank' : undefined"
                  :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
                >
                  {{ item.value }}
                </a>
                <p v-else class="mt-1 text-sm text-navy-100">
                  {{ item.value }}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-navy-200 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {{ site.legalName }}. Seluruh hak cipta dilindungi.</p>
        <div class="flex flex-wrap gap-x-5 gap-y-2">
          <NuxtLink to="/kebijakan-privasi" class="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400">
            Kebijakan Privasi
          </NuxtLink>
          <NuxtLink to="/syarat-ketentuan" class="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-400">
            Syarat dan Ketentuan
          </NuxtLink>
        </div>
      </div>
    </AppContainer>
  </footer>
</template>
