<script setup lang="ts">
const { t } = useI18n()
useHead({ title: () => t('Privacy policy') })
useSeoMeta({ description: () => t('How the Kairav Studio website handles your data.'), ogTitle: () => t('Privacy policy'), ogDescription: () => t('How the Kairav Studio website handles your data.') })
</script>

<template>
<!-- Privacy policy (kairavstudio.md §6): only what the site really does with data; no accounts, the form only composes a mailto. -->
<main id="top">
  <section class="section ab-hero" aria-labelledby="pp-h">
    <div class="wrap">
      <span class="pill"><span class="dot" aria-hidden="true"></span>{{ $t('Privacy') }}</span>
      <h1 id="pp-h">{{ $t('Privacy policy') }}</h1>
      <p class="ab-lead">{{ $t('How this website handles your data, in plain words.') }}</p>
    </div>
  </section>

  <section class="section legal">
    <div class="wrap">
      <div class="measure">
        <p class="muted t-small">{{ $t('Last updated: 21 December 2026') }}</p>
        <h2>{{ $t('No accounts, nothing stored on a server') }}</h2>
        <p>{{ $t('This website has no sign-up or login. It does not collect your personal data or store it on a server.') }}</p>
        <h2>{{ $t('The contact form') }}</h2>
        <p>{{ $t('The form on the Contact page sends nothing by itself. It only opens your own email app with your text filled in. Your message reaches us only if you press send there.') }}</p>
        <h2>{{ $t('Kept in your browser') }}</h2>
        <p>{{ $t('This website keeps two small things in your browser: your choice of light or dark mode, and where you moved Kaikai, the floating chameleon. They stay on your device, and you can clear them in your browser settings.') }}</p>
        <h2>{{ $t('Photos and fonts') }}</h2>
        <p>{{ $t('Member photos load from GitHub, so your browser connects to GitHub to show them. The fonts are served by this website itself.') }}</p>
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
