<script setup lang="ts">
import { members, avatar } from '~/data/members'

const { t } = useI18n()
const localePath = useLocalePath()

useHead({ title: t('Members') })
useSeoMeta({
  description: t('Kairav Studio developers. Choose a member to see their profile and projects.'),
  ogTitle: t('Kairav Studio members'),
  ogDescription: t('Kairav Studio developers. Choose a member to see their profile and projects.')
})
</script>

<template>
<main id="top">
  <!-- The list only (photo, name, role); each card opens /teams/[handle] (kairavstudio.md K8). -->
  <section class="section ab-hero" aria-labelledby="mb-h">
    <div class="wrap">
      <span class="pill"><span class="dot" aria-hidden="true"></span>{{ $t('Members') }}</span>
      <h1 id="mb-h">{{ $t('The people who build your project') }}</h1>
      <p class="ab-lead">{{ $t('Choose a member to see their profile and the projects they have worked on with Kairav.') }}</p>
    </div>
  </section>

  <section class="section" id="daftar" :aria-label="$t('Member list')">
    <div class="wrap">
      <ul class="mb-grid" role="list" :style="`--n:${members.length}`">
        <li v-for="(m, i) in members" :key="m.handle" class="mb" :style="`--i:${i}`">
          <a class="mb__card" :href="localePath(`/teams/${m.handle.toLowerCase()}`)">
            <span class="mb__photo"><img :src="avatar(m, 400)" alt="" width="400" height="400" loading="lazy"></span>
            <span class="mb__name">{{ m.name }}</span>
            <span class="mb__role">{{ $t(m.role ?? 'Developer') }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</main>
</template>
