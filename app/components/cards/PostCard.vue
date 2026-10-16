<script setup lang="ts">
interface PostItem {
  slug: string
  title: string
  description?: string
  category: string
  date?: string
  readingTime?: string
  image?: string
}

const props = withDefaults(
  defineProps<{
    post: PostItem
    image?: string
    compact?: boolean
  }>(),
  {
    image: '',
    compact: false
  }
)

const localePath = useLocalePath()

const displayImage = computed(() => {
  return (
    props.image ||
    props.post.image ||
    'https://framerusercontent.com/images/1Kse6ZxZaIqYjLtJebeRYG2G8s.png?width=1376&height=768'
  )
})
</script>

<template>
  <article
    class="post-card group relative flex flex-col bg-[#07080b] border border-white/10 rounded-sm overflow-hidden transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_8px_30px_rgba(34,197,94,0.12)]"
    :class="{ 'post-card--compact': compact }"
  >
    <!-- Visual Image Frame -->
    <div v-if="!compact" class="post-img-frame relative aspect-video w-full overflow-hidden bg-neutral-900 border-b border-white/10">
      <img
        :src="displayImage"
        :alt="post.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <span class="absolute top-3 left-3 px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider font-semibold bg-[#07080b]/90 text-emerald-400 border border-emerald-500/30 rounded">
        {{ post.category }}
      </span>
    </div>

    <!-- Content Body -->
    <div class="post-content p-6 flex-1 flex flex-col justify-between">
      <div>
        <div class="post-meta flex items-center gap-2 text-xs font-mono text-neutral-400 mb-3">
          <span v-if="compact" class="text-emerald-400 uppercase font-semibold">{{ post.category }}</span>
          <span v-if="compact">·</span>
          <span v-if="post.date">{{ post.date }}</span>
          <span v-if="post.date && post.readingTime">·</span>
          <span v-if="post.readingTime">{{ post.readingTime }}</span>
        </div>

        <h3 class="post-title font-(--font-heading) text-lg text-[#f8f5ec] group-hover:text-emerald-400 transition-colors leading-snug mb-3">
          <NuxtLink :to="localePath(`/insights/${post.slug}`)">
            {{ post.title }}
          </NuxtLink>
        </h3>

        <p v-if="post.description" class="post-desc text-sm text-neutral-400 line-clamp-3 leading-relaxed mb-6 font-(--font-sans)">
          {{ post.description }}
        </p>
      </div>

      <div class="post-read-more pt-4 border-t border-white/5 flex items-center justify-between">
        <NuxtLink
          :to="localePath(`/insights/${post.slug}`)"
          class="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase text-neutral-300 group-hover:text-emerald-400 transition-colors"
        >
          <span>Read Article</span>
          <span class="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
        </NuxtLink>

        <span class="text-xs font-mono text-neutral-600">KAIRAV.DISPATCH</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.post-card--compact {
  border-color: rgba(255, 255, 255, 0.08);
}
</style>
