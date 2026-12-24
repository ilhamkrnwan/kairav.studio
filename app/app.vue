<script setup lang="ts">
import covers from '~/data/og.json'

const { locale } = useI18n()
const route = useRoute()

useSiteHead()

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
