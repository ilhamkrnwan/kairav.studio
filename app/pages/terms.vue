<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
useHead({ title: () => t('Terms of use') })
useSeoMeta({ description: () => t('The terms for using the Kairav Studio website.'), ogTitle: () => t('Terms of use'), ogDescription: () => t('The terms for using the Kairav Studio website.') })
</script>

<template>
<!-- Terms (kairavstudio.md §6): using the website only, no contract clauses. -->
<main id="top">
  <section class="section ab-hero" aria-labelledby="tm-h">
    <div class="wrap">
      <span class="pill"><span class="dot" aria-hidden="true"></span>{{ $t('Terms') }}</span>
      <h1 id="tm-h">{{ $t('Terms of use') }}</h1>
      <p class="ab-lead">{{ $t('A few short terms for using this website.') }}</p>
    </div>
  </section>

  <section class="section legal">
    <div class="wrap">
      <div class="measure">
        <p class="muted t-small">{{ $t('Last updated: 21 December 2026') }}</p>
        <h2>{{ $t('What this website is') }}</h2>
        <p>{{ $t('This website is information about Kairav Studio: what we do, our members, and our projects. You can read it freely, with no account.') }}</p>
        <h2>{{ $t('Member profiles') }}</h2>
        <p>{{ $t('Member profiles come from public GitHub data and from the members themselves.') }}</p>
        <h2>{{ $t('Project work') }}</h2>
        <p>{{ $t('Project work is agreed separately. As on the') }} <a :href="`${localePath('/about')}#alur`">{{ $t('About page') }}</a>, {{ $t('the scope, timeline, and cost are sent in writing before work starts.') }}</p>
        <h2>{{ $t('As is') }}</h2>
        <p>{{ $t('This website is provided as is.') }}</p>
        <h2>{{ $t('Questions') }}</h2>
        <p>{{ $t('Questions about this page? Email us at') }} <a :href="`mailto:${site.email}`">{{ site.email }}</a>.</p>
      </div>
    </div>
  </section>
</main>
</template>

<style scoped>
/* ponytail: one long-reading section; the kit's sections are one screen tall, so this one grows with its text */
main > section.legal { height: auto; padding-top: 0; }
.legal h2 { margin: var(--s-7) 0 var(--s-3); font-size: var(--t-h3); }
.legal p { margin: 0 0 var(--s-3); line-height: 1.65; }
</style>
