<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '~/data/projects/types'
import AppBadge from '~/components/common/AppBadge.vue'

const props = defineProps<{
  project: Project
}>()

const localePath = useLocalePath()

const initials = computed(() => {
  return props.project.title
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
})
</script>

<template>
  <div
    class="project-card group flex flex-col overflow-hidden h-full rounded border border-white/8 bg-[#07080b]/90 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:shadow-2xl"
    :style="{ '--proj-accent': project.accent || '#22c55e' }"
    :data-category="project.type.toLowerCase().replace(/\s+/g, '-')"
  >
    <!-- Visual Header (Links to Case Study) -->
    <NuxtLink
      :to="localePath(`/case-studies/${project.slug}`)"
      class="block relative overflow-hidden aspect-16/10 bg-[#0d0d0f]"
    >
      <img
        v-if="project.image"
        :src="project.image"
        :alt="project.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
        width="800"
        height="500"
      />
      <div v-else class="absolute inset-0 bg-[#0d0d0f] flex items-center justify-center">
        <span class="font-(--font-brand) text-3xl tracking-[0.2em] text-neutral-500 opacity-70 transition-transform duration-300 group-hover:scale-105">
          {{ initials }}
        </span>
      </div>

      <div class="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
      <div
        class="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
        :style="{ background: project.accent || '#22c55e' }"
      />

      <!-- Corner Crosshair Accent Dots -->
      <div class="absolute left-4 top-4 flex items-center gap-1.5 z-10" aria-hidden="true">
        <span class="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span class="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span class="h-1.5 w-1.5 rounded-full bg-white/30" />
      </div>
    </NuxtLink>

    <!-- Content Body -->
    <div class="flex flex-1 flex-col p-6">
      <div class="mb-4 flex items-center justify-between gap-3">
        <AppBadge color="primary" variant="subtle">{{ project.type }}</AppBadge>
        <span class="font-mono text-xs text-neutral-400">{{ project.year }}</span>
      </div>

      <h3 class="font-(--font-heading) text-xl text-[#f8f5ec] transition-colors duration-200 group-hover:text-emerald-400">
        <NuxtLink :to="localePath(`/case-studies/${project.slug}`)">
          {{ project.title }}
        </NuxtLink>
      </h3>

      <p class="mt-3 text-sm leading-relaxed text-neutral-300 flex-1">
        {{ project.summary }}
      </p>

      <!-- Tech Stack Tags -->
      <div class="mt-5 flex flex-wrap gap-1.5">
        <span
          v-for="item in project.stack"
          :key="item"
          class="font-mono text-[10px] px-2 py-0.5 border border-white/10 rounded-full text-white/60 bg-white/2"
        >
          {{ item }}
        </span>
      </div>

      <!-- Action Row -->
      <div class="mt-6 pt-5 border-t border-white/8 flex items-center justify-between gap-3">
        <NuxtLink
          :to="localePath(`/case-studies/${project.slug}`)"
          class="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5"
        >
          <span>Case Study</span>
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4"/>
          </svg>
        </NuxtLink>

        <div class="flex items-center gap-3">
          <a
            v-if="project.githubUrl"
            :href="project.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-neutral-400 hover:text-white transition-colors p-1"
            title="GitHub Repository"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
              <path d="M9 18c-4.51 2-5-2-7-2"/>
            </svg>
          </a>

          <a
            v-if="project.liveUrl"
            :href="project.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-neutral-400 hover:text-white transition-colors p-1"
            title="Live Preview"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" x2="21" y1="14" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
