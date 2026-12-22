<script setup lang="ts">
import covers from '~/data/og.json'

const { locale, t } = useI18n()
const route = useRoute()

// The kit's stylesheets, in the prototype's order (design/contoh/*.html <head>).
const kitCss = ['system.css', 'mascot/mascot.css', 'ui/cards.css', 'motion/motion.css', 'backgrounds/backgrounds.css', 'layout/layout.css', 'icons/icon.css', 'site.css']

useHead({
  htmlAttrs: {
    lang: locale,
    'data-type': 'service',
    'data-radius': 'soft',
    'data-buttons': 'kv',
    'data-motion': ''
  },
  titleTemplate: chunk => (chunk ? `${chunk} | Kairav Studio` : t('Kairav Studio: websites, system integration, AI, and IoT')),
  meta: [
    { name: 'description', content: () => t('Kairav Studio builds websites and landing pages, system integration, AI adoption, and IoT. After launch, we maintain it, hand it over, or come when called.') },
    { name: 'theme-color', content: '#f4f2ea', media: '(prefers-color-scheme: light)' },
    { name: 'theme-color', content: '#0b0c0f', media: '(prefers-color-scheme: dark)' }
  ],
  link: [
    { rel: 'preload', as: 'font', type: 'font/woff2', href: '/kit/fonts/red-hat-display-latin-wght-normal.woff2', crossorigin: '' },
    { rel: 'preload', as: 'font', type: 'font/woff2', href: '/kit/fonts/red-hat-text-latin-wght-normal.woff2', crossorigin: '' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    ...kitCss.map(href => ({ rel: 'stylesheet', href: `/kit/${href}` }))
  ],
  script: [
    // before paint, as in the prototype: the visitor's theme, then the classes the kit's entrances wait on
    { innerHTML: 'try{const t=localStorage.getItem("kairav-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add("nav-boot");if(scrollY>16)document.documentElement.classList.add("is-scrolled")' },
    { innerHTML: 'document.documentElement.classList.add("m-enter","mo-js");setTimeout(()=>document.documentElement.classList.add("m-enter-done"),700);setTimeout(()=>document.documentElement.classList.remove("nav-boot"),700);setTimeout(()=>document.documentElement.classList.add("mo-safe"),2500)' },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: site.name,
        url: site.url,
        logo: `${site.url}/logo.png`,
        email: site.email,
        telephone: site.whatsapp,
        address: { '@type': 'PostalAddress', addressLocality: 'Sleman', addressRegion: 'Daerah Istimewa Yogyakarta', addressCountry: 'ID' },
        sameAs: [site.github]
      })
    }
  ]
})

// Crawlers read the initial HTML. Query strings and mixed-case handles share one image.
const pagePath = computed(() => route.path.toLowerCase().replace(/\/+$/, '') || '/')
const cover = computed(() => {
  const key = pagePath.value
  return Object.hasOwn(covers, key)
    ? covers[key as keyof typeof covers]
    : covers[locale.value === 'en' ? '/en' : '/']
})
const imageUrl = computed(() => new URL(cover.value.image, site.url).href)
useSeoMeta({
  ogSiteName: site.name,
  ogType: 'website',
  ogUrl: () => site.url + pagePath.value,
  ogLocale: () => locale.value === 'en' ? 'en_US' : 'id_ID',
  ogImage: imageUrl,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => cover.value.alt,
  twitterCard: 'summary_large_image',
  twitterImage: imageUrl,
  twitterImageAlt: () => cover.value.alt
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
