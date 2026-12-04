// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  components: [
    { path: '~/components/ui', pathPrefix: false },
    { path: '~/components/layout', pathPrefix: false },
    { path: '~/components/sections', pathPrefix: false },
  ],

  typescript: {
    strict: true,
    typeCheck: true,
  },

  ui: {
    // The supplied design is light-only. Dark mode will be added when a
    // dark design is available.
    colorMode: false,
  },

  icon: {
    clientBundle: {
      scan: true,
    },
  },

  fonts: {
    families: [
      { name: 'Manrope', provider: 'google', weights: [500, 600, 700, 800] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600] },
    ],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      titleTemplate: '%s · PT Mahakarya Bangunan Nusantara',
      meta: [
        {
          name: 'description',
          content:
            'Profil PT Mahakarya Bangunan Nusantara, perusahaan yang bergerak di bidang konstruksi, renovasi, dan solusi bangunan.',
        },
        { name: 'theme-color', content: '#142B45' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
})
