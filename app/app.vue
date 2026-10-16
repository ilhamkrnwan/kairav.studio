<script setup lang="ts">
const { locale } = useI18n()

// Global OpenGraph & Twitter Defaults
useSeoMeta({
  ogSiteName: 'Kairav Studio',
  ogType: 'website',
  ogImage: 'https://kairavstudio.com/og-image.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Kairav Studio — High-Velocity Websites & Digital Systems',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://kairavstudio.com/og-image.jpg',
  twitterSite: '@kairavstudio',
  twitterCreator: '@kairavstudio',
  author: 'Kairav Studio Systems Core',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
})

// Root Head & Structured Data Schema (Organization + WebSite) for GEO and AEO
useHead({
  htmlAttrs: {
    lang: computed(() => locale.value)
  },
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} — Kairav Studio` : 'Kairav Studio — High-Velocity Websites & Digital Systems'
  },
  meta: [
    { name: 'theme-color', content: '#07080b' },
    { name: 'description', content: 'Kairav Studio builds modern brand websites, sub-100ms TTFB web systems, SEO/GEO-ready content architecture, and scalable digital systems in Yogyakarta.' }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://kairavstudio.com/#organization',
            name: 'Kairav Studio',
            url: 'https://kairavstudio.com',
            logo: {
              '@type': 'ImageObject',
              url: 'https://kairavstudio.com/logo-mark.avif',
              width: 512,
              height: 512
            },
            image: 'https://kairavstudio.com/og-image.jpg',
            description: 'Engineering consultancy and digital studio building high-velocity websites, sub-100ms systems, and automated workflows.',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Yogyakarta',
              addressCountry: 'ID'
            },
            sameAs: [
              'https://github.com/kairavstudio',
              'https://twitter.com/kairavstudio',
              'https://linkedin.com/company/kairavstudio'
            ],
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'hello@kairav.studio',
              contactType: 'sales',
              availableLanguage: ['English', 'Indonesian']
            }
          },
          {
            '@type': 'WebSite',
            '@id': 'https://kairavstudio.com/#website',
            url: 'https://kairavstudio.com',
            name: 'Kairav Studio',
            publisher: {
              '@id': 'https://kairavstudio.com/#organization'
            }
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
