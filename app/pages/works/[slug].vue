<script setup lang="ts">
import { projects, findProject } from '~/data/projects'
import { avatar, findMember } from '~/data/members'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const p = findProject(String(route.params.slug))
if (!p) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const team = Object.entries(p.roles).map(([handle, role]) => ({ handle, role, m: findMember(handle)! }))
const others = projects.filter(x => x !== p)

useHead({ title: `${p.title} · ${t('Projects')}` })
useSeoMeta({
  description: t(p.description),
  ogTitle: `${p.title} · ${t('Kairav Studio projects')}`,
  ogDescription: t(p.description)
})
</script>

<template>
<main id="top">
  <!-- Project detail (kairavstudio.md K17), data from app/data/projects.ts. Facts only from §4.2a. -->
  <section class="section pd" aria-labelledby="pd-h">
    <div class="wrap">
      <a class="pd__back" :href="localePath('/works')"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>{{ $t('All projects') }}</a>
      <div class="pd__head">
        <div class="pj__meta"><span class="pj__chip">{{ $t(p.kind) }}</span><span>{{ $t(p.status) }}</span><span>{{ p.year }}</span></div>
        <h1 id="pd-h">{{ p.title }}</h1>
        <p class="ab-lead">{{ $t(p.lead) }}</p>
      </div>
      <div class="pd__gallery">
        <figure v-for="g in p.gallery" :key="g.src"><img :src="g.src" :alt="$t(g.alt)" loading="lazy"><figcaption>{{ $t(g.caption) }}</figcaption></figure>
      </div>
      <div class="pd__grid">
        <dl class="pd__facts">
          <div><dt>{{ $t('Institution') }}</dt><dd>{{ p.institution }}</dd></div>
          <div><dt>Status</dt><dd>{{ $t(p.status) }}</dd></div>
          <div><dt>{{ $t('Year') }}</dt><dd>{{ p.year }}</dd></div>
          <div><dt>{{ $t('Service') }}</dt><dd>{{ $t(p.service) }}</dd></div>
          <div><dt>{{ $t('Proof') }}</dt><dd><a :href="p.demo" rel="noopener" target="_blank">{{ $t('Public demo') }}</a></dd></div>
        </dl>
        <div class="pd__side">
          <h2 class="pc__label">{{ $t('Team') }}</h2>
          <ul class="pc__team" role="list"><li v-for="x in team" :key="x.handle"><a :href="localePath(`/teams/${x.handle.toLowerCase()}`)"><img :src="avatar(x.m, 96)" alt="" width="40" height="40" loading="lazy"><span><b>@{{ x.handle }}</b><small>{{ $t(x.role) }}</small></span></a></li></ul>
          <h2 class="pc__label">{{ $t('What we built') }}</h2>
          <ul class="pc__stack" role="list"><li v-for="b in p.built" :key="b">{{ $t(b) }}</li></ul>
          <div class="btn-row"><a class="btn btn--primary" :href="p.demo" rel="noopener" target="_blank">{{ $t('Open demo') }}</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section pd-more" aria-labelledby="pd-more-h">
    <div class="wrap">
      <div class="md__more-head">
        <h2 id="pd-more-h">{{ $t('Other projects') }}</h2>
        <a class="btn btn--secondary" :href="localePath('/works')">{{ $t('See all projects') }}</a>
      </div>
      <div class="pj-grid">
        <a v-for="o in others" :key="o.slug" class="pj pj--half" :href="localePath(`/works/${o.slug}`)">
          <div class="pj__media"><img :src="o.img" :alt="$t(o.imgAlt)" loading="lazy"><span class="pj__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></div>
          <div class="pj__body">
            <div class="pj__meta"><span class="pj__chip">{{ $t(o.kind) }}</span><span>{{ $t(o.status) }} · {{ o.year }}</span></div>
            <h3>{{ o.title }}</h3>
            <p>{{ $t(o.summary) }}</p>
          </div>
        </a>
        <a class="pj pj--yours pj--half" :href="`mailto:${site.email}`">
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
