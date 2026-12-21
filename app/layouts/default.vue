<template>
  <SiteNav />
  <slot />
  <SiteFooter />
  <nav class="actionbar" :aria-label="$t('Quick actions')">
    <a class="btn btn--primary" :href="`mailto:${site.email}`">{{ $t('Tell us about your project') }}</a>
  </nav>
</template>
