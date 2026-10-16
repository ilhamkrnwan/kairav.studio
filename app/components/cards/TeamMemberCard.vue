<script setup lang="ts">
import type { Contributor } from '~/data/contributors'

defineProps<{
  member: Contributor
}>()
</script>

<template>
  <article class="team-card group flex h-full flex-col p-6 rounded border border-white/8 bg-[#07080b]/90 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:shadow-2xl">
    <div class="flex items-center gap-4">
      <img
        :src="member.avatar"
        :alt="member.name"
        class="w-14 h-14 rounded-full border border-white/15 bg-white/5 object-cover transition-colors duration-200 group-hover:border-emerald-400"
        width="56"
        height="56"
        loading="lazy"
      />
      <div class="min-w-0">
        <h3 class="font-(--font-heading) text-lg text-[#f8f5ec]">
          {{ member.name }}
        </h3>
        <a
          v-if="member.handle"
          :href="member.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-mono text-xs text-neutral-400 transition-colors hover:text-emerald-400"
        >
          @{{ member.handle }}
        </a>
      </div>
    </div>

    <p class="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
      {{ member.role }}
    </p>

    <p class="mt-3 flex-1 text-sm leading-relaxed text-neutral-300">
      {{ member.bio }}
    </p>

    <!-- Skills List -->
    <div v-if="member.skills" class="mt-5 flex flex-wrap gap-1.5">
      <span
        v-for="skill in member.skills"
        :key="skill"
        class="font-mono text-[10px] uppercase tracking-wider text-white/60 border border-white/10 rounded-full px-2.5 py-0.5 bg-white/2"
      >
        {{ skill }}
      </span>
    </div>

    <!-- Social Links Row -->
    <div class="mt-6 flex flex-wrap items-center gap-4 border-t border-white/8 pt-5 text-sm font-semibold">
      <a
        :href="member.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 text-neutral-300 transition-colors hover:text-emerald-400"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
          <path d="M9 18c-4.51 2-5-2-7-2"/>
        </svg>
        <span>GitHub</span>
      </a>

      <a
        v-if="member.portfolioUrl"
        :href="member.portfolioUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 text-neutral-300 transition-colors hover:text-emerald-400"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" x2="21" y1="14" y2="3"/>
        </svg>
        <span>Portfolio</span>
      </a>
    </div>
  </article>
</template>
