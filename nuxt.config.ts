// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  // Site 100 % statique (SPA) : aucune Function Netlify.
  // Pour repasser en SSR : supprimer `ssr: false` et le bloc `nitro`, puis builder avec `nuxt build`.
  ssr: false,
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: ['/', '/artist', '/genre', '/parcourir', '/playlist', '/library', '/my-playlist', '/premium', '/search'],
    },
  },
  app: {
    head: {
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg'
        }
      ]
    }
  },
  css: [
    '~/assets/scss/reset.scss',
    '~/assets/scss/main.scss',
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/assets/scss/foundations/index.scss" as *;
          `
        }
      }
    }
  },
  modules: ['@pinia/nuxt', '@nuxtjs/google-fonts'],
  googleFonts: {
    families: {
      'Work+Sans': [400, 600, 700, 800, 900]
    },
    display: 'swap'
  },
  components: [
    { path: '~/components', pathPrefix: false } 
  ]
})
