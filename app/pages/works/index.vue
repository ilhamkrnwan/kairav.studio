<script setup lang="ts">
import { projects } from '~/data/projects'

const { t } = useI18n()
const localePath = useLocalePath()

useHead({ title: t('Projects') })
useSeoMeta({
  description: t('Projects the Kairav Studio team has built, with a demo you can open and the names of the people who made them.'),
  ogTitle: t('Kairav Studio projects'),
  ogDescription: t('Projects the Kairav Studio team has built, with a demo you can open and the names of the people who made them.')
})
</script>

<template>
<main id="top">
  <!-- The list only; each card opens /works/[slug]. Projects must meet kairavstudio.md §4.1. No filters until there is more than one project (§6). -->
  <section class="section ab-hero" aria-labelledby="pj-h">
    <div class="wrap">
      <span class="pill"><span class="dot" aria-hidden="true"></span>{{ $t('Projects') }}</span>
      <h1 id="pj-h">{{ $t('Projects we have built') }}</h1>
      <p class="ab-lead">{{ $t('Every project has proof you can open yourself, and lists who worked on it. We are adding to the list step by step.') }}</p>
    </div>
  </section>

  <section class="section" id="daftar-project" :aria-label="$t('Project list')">
    <div class="wrap">
      <div class="pj-grid">
        <a v-for="p in projects" :key="p.slug" class="pj pj--half" :href="localePath(`/works/${p.slug}`)">
          <div class="pj__media"><img :src="p.img" :alt="$t(p.imgAlt)" loading="lazy"><span class="pj__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></div>
          <div class="pj__body">
            <div class="pj__meta"><span class="pj__chip">{{ $t(p.kind) }}</span><span>{{ $t(p.status) }} · {{ p.year }}</span></div>
            <h3>{{ p.title }}</h3>
            <p>{{ $t(p.summary) }}</p>
          </div>
        </a>
        <a class="pj pj--yours" :class="projects.length % 2 === 0 ? 'pj--full' : 'pj--half'" :href="`mailto:${site.email}`">
          <div class="pj__media"><span class="pj__plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></div>
          <div class="pj__body">
            <div class="pj__meta"><span class="pj__chip">{{ $t('Next') }}</span><span>{{ $t('Your project') }}</span></div>
            <h3>{{ $t('The next project could be yours') }}</h3>
            <p>{{ $t('Tell us by email what you want to build. We reply with follow-up questions and the first steps.') }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>
</main>
</template>
