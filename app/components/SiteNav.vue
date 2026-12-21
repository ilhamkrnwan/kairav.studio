<script setup lang="ts">
const localePath = useLocalePath()
const route = useRoute()
// the nav pill rests on the current section (public/kit/site.js reads aria-current)
const here = (path: string) => (route.path.startsWith(localePath(path)) ? 'page' : undefined)
</script>

<template>
<header class="nav nav--split">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">{{ $t('Skip to content') }}</a>
    <nav class="nav__links" :aria-label="$t('Main')">
      <div class="nav__item"><a class="nav__link" :href="localePath('/about')" :aria-current="here('/about')">{{ $t('About') }}</a></div>
      <div class="nav__item"><a class="nav__link" :href="localePath('/works')" :aria-current="here('/works')">{{ $t('Projects') }}</a></div>
      <div class="nav__item"><a class="nav__link" :href="localePath('/teams')" :aria-current="here('/teams')">{{ $t('Members') }}</a></div>
      <div class="nav__item"><a class="nav__link" :href="localePath('/contact')" :aria-current="here('/contact')">{{ $t('Contact') }}</a></div>
      <span class="nav__ind" aria-hidden="true"></span>
      <div class="nav__extra">
        <p>{{ $t('What we do') }}</p>
        <ul role="list"><li>{{ $t('Websites') }}</li><li>{{ $t('System integration') }}</li><li>{{ $t('AI adoption') }}</li><li>IoT</li></ul>
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
      </div>
    </nav>
    <a class="nav__logo" :href="localePath('/')"><img src="/logo.png" alt="" width="32" height="32">Kairav Studio</a>
    <div class="nav__actions">
      <button class="theme-toggle" type="button" :aria-label="$t('Switch between light and dark mode')" data-theme-toggle>
        <svg class="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>
        <svg class="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <a class="btn btn--primary" :href="`mailto:${site.email}`">{{ $t('Tell us about your project') }}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" :aria-label="$t('Menu')">
      <span class="nav__burger" aria-hidden="true"><i></i><i></i></span>
    </button>
  </div>
</header>
</template>
