<script setup lang="ts">
import { members, avatar, findMember } from '~/data/members'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const m = findMember(String(route.params.handle))
if (!m) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const gh = `https://github.com/${m.handle}`
// brand marks: lucide (ISC) for Instagram, LinkedIn, GitHub; simple-icons (CC0) for X
const ICON = {
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-8-2"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  x: '<path fill="currentColor" stroke="none" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>'
}
const NAME = { email: 'Email', github: 'GitHub', instagram: 'Instagram', linkedin: 'LinkedIn', x: 'X' }
// Without a website the main button already opens GitHub, so the GitHub disc is left out.
const social = [...(m.web ? [{ type: 'github' as const, url: gh }] : []), ...m.social]
// The next five members after this one (alphabetical, wrapping), so every profile leads somewhere else.
const at = members.indexOf(m)
const others = Array.from({ length: Math.min(5, members.length - 1) }, (_, i) => members[(at + i + 1) % members.length]!)

useHead({ title: `${m.name} · ${t('Members')}` })
useSeoMeta({
  description: t('Profile of a Kairav Studio member and the projects they have worked on with Kairav.'),
  ogTitle: `${m.name} · ${t('Kairav Studio members')}`,
  ogDescription: t('Profile of a Kairav Studio member and the projects they have worked on with Kairav.')
})
</script>

<template>
<main id="top">
  <!-- Member page (kairavstudio.md K8), data from app/data/members.ts. -->
  <section class="section pd md" aria-labelledby="md-h" :style="`--n:${others.length + 2};--step:1.5s`">
    <div class="wrap">
      <a class="pd__back" :href="localePath('/teams')"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>{{ $t('All members') }}</a>
      <div class="md__profile">
        <span class="md__photo"><img :src="avatar(m, 600)" :alt="`${$t('GitHub profile photo of')} ${m.name}`" width="400" height="400"></span>
        <div class="md__info">
          <h1 id="md-h">{{ m.name }}</h1>
          <p class="md__role">{{ $t(m.role ?? 'Developer') }}</p>
          <p v-if="m.bio" class="md__bio">{{ $t(m.bio) }}</p>
          <dl class="pd__facts">
            <div v-if="m.loc"><dt>{{ $t('Location') }}</dt><dd>{{ m.loc }}</dd></div>
            <div v-if="m.web"><dt>Website</dt><dd><a :href="m.web" rel="noopener" target="_blank">{{ m.web.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') }}</a></dd></div>
            <div><dt>GitHub</dt><dd><a :href="gh" rel="noopener" target="_blank">@{{ m.handle }}</a></dd></div>
          </dl>
          <div class="md__links">
            <a class="btn btn--primary" :href="m.web || gh" rel="noopener" target="_blank">{{ m.web ? $t('Visit website') : $t('See GitHub profile') }}</a>
            <ul v-if="social.length" class="md__social" role="list" :aria-label="$t('Social media')">
              <li v-for="s in social" :key="s.url"><a :href="s.url" rel="noopener" target="_blank" :aria-label="`${NAME[s.type]} ${m.name}`" :title="NAME[s.type]"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="ICON[s.type]" /></a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="md__more">
        <div class="md__more-head">
          <h2>{{ $t('Other members') }}</h2>
          <a class="btn btn--secondary" :href="localePath('/teams')">{{ $t('See all members') }}</a>
        </div>
        <ul class="mb-grid" role="list">
          <li v-for="(o, i) in others" :key="o.handle" class="mb" :style="`--i:${i + 2}`">
            <a class="mb__card" :href="localePath(`/teams/${o.handle.toLowerCase()}`)"><span class="mb__photo"><img :src="avatar(o, 400)" alt="" width="400" height="400" loading="lazy"></span><span class="mb__name">{{ o.name }}</span><span class="mb__role">{{ $t(o.role ?? 'Developer') }}</span></a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</main>
</template>
