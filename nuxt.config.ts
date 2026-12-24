// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  components: [{ path: '~/components', pathPrefix: false }],

  // The design kit (public/kit) is the prototype's own CSS, linked in useSiteHead.ts in the prototype's order.
  // Variable fonts live in public/kit/fonts and are declared in site.css so Vite dev hydration never unloads them.
  css: ['~/assets/css/motion.css'],

  // <kv-mascot> is the Kaikai custom element from public/kit/mascot/mascot.js
  vue: { compilerOptions: { isCustomElement: tag => tag.startsWith('kv-') } },

  modules: ['@nuxtjs/i18n'],

  routeRules: {
    // K17: case studies moved to /works/[slug]
    '/case-studies/**': { redirect: { to: '/works/**', statusCode: 301 } },
    '/en/case-studies/**': { redirect: { to: '/en/works/**', statusCode: 301 } }
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en', '/sitemap.xml', '/robots.txt', '/llms.txt']
    }
  },

  i18n: {
    // Keys are the English sentences themselves (K31): English needs no file, Indonesian maps them.
    locales: [
      {
        code: 'id',
        language: 'id-ID',
        name: 'Bahasa Indonesia',
        files: ['id/common.json', 'id/home.json', 'id/about.json', 'id/teams.json', 'id/works.json', 'id/contact.json', 'id/legal.json']
      },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' } // empty: the keys are the English text
    ],
    defaultLocale: 'id',
    strategy: 'prefix_except_default',
    langDir: 'lang',
    detectBrowserLanguage: false
  }
})
