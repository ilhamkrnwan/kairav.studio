<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
const localePath = useLocalePath()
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
