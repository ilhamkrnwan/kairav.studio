<script setup lang="ts">
import type { Service } from '~/data/services/types'
import AppBadge from '~/components/common/AppBadge.vue'

const props = defineProps<{
  service: Service
}>()

const localePath = useLocalePath()
</script>

<template>
  <article
    class="service-card group relative flex h-full flex-col overflow-hidden rounded border border-[#071415]/10 bg-white/70 backdrop-blur-md transition-all duration-300 hover:border-[#071415]/25 hover:shadow-xl"
    :style="{ '--svc-accent': service.accent }"
  >
    <!-- Cover Image -->
    <div class="relative overflow-hidden aspect-video bg-[#071415]">
      <img
        :src="service.image"
        :alt="service.title"
        class="w-full h-full object-cover filter grayscale contrast-125 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
        loading="lazy"
        width="640"
        height="360"
      />
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

      <!-- Floating Icon Badge -->
      <div
        class="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#071415]/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white"
        aria-hidden="true"
        v-html="service.icon"
      />
    </div>

    <!-- Content -->
    <div class="flex flex-1 flex-col p-6 text-[#071415]">
      <div class="mb-4 flex flex-wrap gap-2">
        <AppBadge
          v-for="tag in service.tags"
          :key="tag"
          color="neutral"
          variant="subtle"
        >
          {{ tag }}
        </AppBadge>
      </div>

      <h3 class="font-(--font-heading) text-xl transition-colors duration-200 group-hover:text-emerald-700">
        <NuxtLink :to="localePath(`/tools/${service.id}`)" class="service-card__title-link">
          {{ service.title }}
        </NuxtLink>
      </h3>

      <p class="mt-3 text-sm leading-relaxed text-[#4a5658]">
        {{ service.summary }}
      </p>

      <div class="mt-4">
        <span class="font-mono text-[10px] tracking-wider text-[#617072] uppercase block mb-1">
          Target Audience:
        </span>
        <p class="text-sm leading-relaxed text-[#4a5658] m-0">
          {{ service.detail }}
        </p>
      </div>

      <!-- Deliverables List -->
      <ul class="mt-5 grid gap-2 list-none p-0 m-0">
        <li
          v-for="item in service.deliverables"
          :key="item"
          class="flex items-start gap-2.5 text-sm text-[#4a5658]"
        >
          <span
            class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
            :style="{ background: service.accent || '#4f7d18' }"
          />
          <span>{{ item }}</span>
        </li>
      </ul>

      <!-- CTA link -->
      <NuxtLink
        :to="localePath(`/tools/${service.id}`)"
        class="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#071415] hover:text-[#4f7d18] transition-colors relative z-10"
      >
        <span>Explore Service</span>
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 8h10M9 4l4 4-4 4"/>
        </svg>
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.service-card__title-link::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}
</style>
