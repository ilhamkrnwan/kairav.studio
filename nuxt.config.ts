// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    }
  ],

  css: [
    '@fontsource/inter/400.css',
    '@fontsource/inter/600.css',
    '@fontsource/inter/700.css',
    '@fontsource/jetbrains-mono/500.css',
    '@fontsource/space-grotesk/600.css',
    '@fontsource/syncopate/400.css',
    '@fontsource/syncopate/700.css',
    '~/assets/css/global.css'
  ],

  modules: [
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxtjs/i18n'
  ],

  nitro: {
    prerender: {
      routes: ['/sitemap.xml', '/robots.txt', '/llms.txt']
    }
  },

  i18n: {
    locales: [
      { code: 'id', name: 'Bahasa Indonesia', file: 'id.json' },
      { code: 'en', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'id',
    strategy: 'prefix_except_default',
    langDir: 'lang'
  }
})
