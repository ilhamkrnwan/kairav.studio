<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()

useSiteHead()
useHead({
  title: () => props.error.statusCode === 404 ? t('Page not found') : String(props.error.statusCode),
  meta: [{ name: 'robots', content: 'noindex' }]
})
</script>

<template>
  <NuxtLayout>
    <main id="top">
      <section class="section ab-hero" aria-labelledby="err-h">
        <div class="wrap">
          <span class="pill"><span class="dot" aria-hidden="true"></span>{{ error.statusCode }}</span>
          <h1 id="err-h">{{ error.statusCode === 404 ? $t('Page not found') : error.statusMessage }}</h1>
          <a class="btn btn--primary" :href="localePath('/')">{{ $t('Back to home') }}</a>
        </div>
      </section>
    </main>
  </NuxtLayout>
</template>
