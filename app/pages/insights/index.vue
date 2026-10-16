<script setup lang="ts">
import { ref, computed } from 'vue'
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import { blogPosts } from '~/data/blog'

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'Insights & Engineering Dispatches',
  description: 'Practical writing on web performance, open source software, SEO, GEO, and resilient digital architectures by Kairav Studio.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

const activeCategory = ref('all')

const categories = [
  { id: 'all', label: 'All Dispatches', count: blogPosts.length },
  { id: 'Performance', label: 'Performance', count: blogPosts.filter(p => p.category.toLowerCase().includes('perf')).length },
  { id: 'Open Source', label: 'Open Source', count: blogPosts.filter(p => p.category.toLowerCase().includes('open') || p.category.toLowerCase().includes('source')).length },
  { id: 'Visibility & SEO', label: 'Visibility & SEO', count: blogPosts.filter(p => p.category.toLowerCase().includes('seo') || p.category.toLowerCase().includes('geo')).length }
]

const postImages: Record<string, string> = {
  'why-fast-websites-still-matter': '/images/blog/why-fast-websites-still-matter.avif',
  'building-with-an-open-source-spirit': '/images/blog/building-with-an-open-source-spirit.avif',
  'seo-and-geo-for-modern-brands': '/images/blog/seo-and-geo-for-modern-brands.avif'
}

const filteredPosts = computed(() => {
  if (activeCategory.value === 'all') return blogPosts
  return blogPosts.filter(p => {
    if (activeCategory.value === 'Performance') return p.category.toLowerCase().includes('perf')
    if (activeCategory.value === 'Open Source') return p.category.toLowerCase().includes('open') || p.category.toLowerCase().includes('source')
    if (activeCategory.value === 'Visibility & SEO') return p.category.toLowerCase().includes('seo') || p.category.toLowerCase().includes('geo')
    return true
  })
})

const featuredPost = computed(() => blogPosts[0]!)
</script>

<template>
  <main class="insights-page">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. DARK BLUEPRINT HERO (#07080b)                                        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="insights-hero-section" aria-label="Insights Overview">
      <div class="insights-container">
        <!-- Top Telemetry Header Bar -->
        <div class="insights-telemetry-bar">
          <div class="telemetry-left">
            <span class="telemetry-text">INSIGHTS & ARCHITECTURE ESSAYS</span>
          </div>
          <div class="telemetry-right">
            <span class="telemetry-text">YOGYAKARTA (UTC+7) · 2026 ARCHIVE</span>
          </div>
          <span class="grid-cross cross--tl" aria-hidden="true">+</span>
          <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        </div>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Journal Dossier
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Engineering Essays
            </div>

            <div class="rating-badge">
              <span class="rating-star" aria-hidden="true">★</span>
              <span class="rating-val">100%</span>
              <span class="rating-desc">Production Tested</span>
            </div>

            <div class="journal-meta-card">
              <span class="meta-label">EDITORIAL THESIS</span>
              <span class="meta-val">Pragmatic Tech</span>
              <span class="meta-desc">Zero superficial trend chasing. Only battle-tested findings from active systems.</span>
            </div>

            <div class="journal-meta-card">
              <span class="meta-label">CONTRIBUTORS</span>
              <span class="meta-val">Senior Collective</span>
              <span class="meta-desc">Direct notes from developers, systems architects, and UI craftspeople.</span>
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="insights-meta-top">
              <nav class="insights-breadcrumbs" aria-label="Breadcrumbs">
                <NuxtLink to="/">Studio</NuxtLink>
                <span class="crumb-sep">/</span>
                <span class="crumb-current">Insights & Dispatches</span>
              </nav>

              <span class="insights-badge-pill">
                2026 ARCHIVE
              </span>
            </div>

            <h1 class="insights-hero-title">
              Notes on Speed, Architecture & <span class="title-highlight">Digital Craft.</span>
            </h1>

            <p class="insights-hero-summary">
              Short, practical writing for teams that care about real web performance, resilient backend systems, AI integrations that actually solve problems, and search visibility.
            </p>

            <!-- Featured Dispatch Card -->
            <div v-if="featuredPost" class="featured-dispatch-card">
              <div class="featured-img-frame">
                <span class="featured-tag">FEATURED DISPATCH</span>
                <img
                  :src="postImages[featuredPost.slug] || 'https://framerusercontent.com/images/jQ4Hi4oiEduhRH7VSroCWQKfILc.png?width=1376&height=768'"
                  :alt="featuredPost.title"
                  class="featured-img"
                  loading="eager"
                />
              </div>

              <div class="featured-body">
                <div class="featured-meta-row">
                  <span class="dispatch-cat">{{ featuredPost.category }}</span>
                  <span class="dispatch-dot">·</span>
                  <span class="dispatch-date">{{ featuredPost.date }}</span>
                  <span class="dispatch-dot">·</span>
                  <span class="dispatch-time">{{ featuredPost.readingTime }}</span>
                </div>

                <h2 class="featured-title">
                  <NuxtLink :to="`/insights/${featuredPost.slug}`">
                    {{ featuredPost.title }}
                  </NuxtLink>
                </h2>

                <p class="featured-desc">
                  {{ featuredPost.description }}
                </p>

                <div class="featured-action-row">
                  <AppButton :to="`/insights/${featuredPost.slug}`" variant="lime" size="md">
                    Read Full Dispatch
                  </AppButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 2. ARTICLE ARCHIVE GRID (Light Canvas #f8f5ec)                          -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="archive-section" aria-label="All Dispatches">
      <div class="insights-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Topic Filter
            </div>

            <div class="categories-filter-list">
              <button
                v-for="cat in categories"
                :key="cat.id"
                type="button"
                class="category-btn"
                :class="{ 'is-active': activeCategory === cat.id }"
                @click="activeCategory = cat.id"
              >
                <span>{{ cat.label }}</span>
                <span class="cat-pill">{{ cat.count }}</span>
              </button>
            </div>
          </aside>

          <!-- Right Main Grid -->
          <div class="band-main main-light">
            <div class="archive-header-wrap">
              <span class="archive-eyebrow">01 · ARCHIVED ARTICLES</span>
              <h2 class="archive-title">Recent Engineering Articles.</h2>
              <p class="archive-desc">
                Browse our collection of dispatches on web performance, open source software, and search visibility.
              </p>
            </div>

            <div class="posts-grid">
              <PostCard
                v-for="post in filteredPosts"
                :key="post.slug"
                :post="post"
                :image="postImages[post.slug]"
              />
            </div>
          </div>
        </div>

        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 3. BOTTOM CTA BANNER (Dark Obsidian #07080b)                           -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="insights-cta-section" aria-label="Get in Touch">
      <div class="insights-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>

        <div class="cta-inner-box">
          <span class="cta-eyebrow">HAVE A SYSTEM YOU WANT TO DISCUSS?</span>
          <h2 class="cta-title">
            Let's Apply These Principles to Your Product.
          </h2>
          <p class="cta-desc">
            We partner with ambitious teams to build high-performance web systems, custom dashboards, and AI integrations.
          </p>

          <div class="cta-button-cluster">
            <AppButton to="/contact" variant="lime" size="lg">
              Initiate Project Intake
            </AppButton>
            <AppButton to="/works" variant="outline" size="lg">
              Explore Selected Works
            </AppButton>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.insights-page {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

.insights-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .insights-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.insights-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(7, 8, 11, 0.95);
  z-index: 1;
}

.container-light {
  background: #f8f5ec;
  color: #07080b;
  border-color: rgba(7, 8, 11, 0.12);
}

.grid-cross {
  position: absolute;
  font-family: var(--font-mono, monospace);
  font-size: 1.15rem;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
  pointer-events: none;
  user-select: none;
  z-index: 10;
}

.container-light .grid-cross {
  color: rgba(7, 8, 11, 0.3);
}

.cross--tl { top: -0.6rem; left: -0.45rem; }
.cross--tr { top: -0.6rem; right: -0.45rem; }
.cross--bl { bottom: -0.6rem; left: -0.45rem; }
.cross--br { bottom: -0.6rem; right: -0.45rem; }

.insights-telemetry-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.5);
}

.band-row {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 900px) {
  .band-row {
    grid-template-columns: 24% 76%;
  }
}

.band-rail {
  padding: 2.25rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 900px) {
  .band-rail {
    border-bottom: none;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
  }
}

.rail-light {
  border-color: rgba(7, 8, 11, 0.12) !important;
}

.rail-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #b6ff5c;
}

.rail-tag--dark {
  color: #07080b !important;
  font-weight: 700;
}

.rail-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.08);
  border: 1px solid rgba(182, 255, 92, 0.25);
  color: #b6ff5c;
  font-size: 0.72rem;
  font-family: var(--font-mono, monospace);
  letter-spacing: 0.06em;
  width: fit-content;
}

.rating-badge {
  padding: 0.85rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 4px;
}

.rating-star {
  color: #b6ff5c;
  margin-right: 0.35rem;
}

.rating-val {
  font-weight: 700;
  font-size: 1.1rem;
}

.rating-desc {
  display: block;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
}

.journal-meta-card {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.meta-label {
  font-size: 0.62rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.08em;
}

.meta-val {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: #f8f5ec;
}

.meta-desc {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.55);
}

.band-main {
  padding: 2.25rem 1.5rem;
}

@media (min-width: 640px) {
  .band-main {
    padding: 3rem 2.5rem;
  }
}

.insights-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.insights-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
}

.insights-breadcrumbs a {
  color: #b6ff5c;
}

.insights-badge-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.1);
  border: 1px solid rgba(182, 255, 92, 0.3);
  color: #b6ff5c;
  letter-spacing: 0.08em;
}

.insights-hero-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.title-highlight {
  color: #b6ff5c;
}

.insights-hero-summary {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 2.5rem;
  max-width: 860px;
}

.featured-dispatch-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 6px;
  overflow: hidden;
}

@media (min-width: 768px) {
  .featured-dispatch-card {
    grid-template-columns: 45% 55%;
  }
}

.featured-img-frame {
  position: relative;
  aspect-ratio: 16 / 10;
  background: #000;
}

.featured-tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: rgba(7, 8, 11, 0.85);
  color: #b6ff5c;
  font-family: var(--font-mono, monospace);
  font-size: 0.62rem;
  padding: 0.2rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 5;
}

.featured-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-body {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.featured-meta-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 0.75rem;
}

.dispatch-cat {
  color: #b6ff5c;
  font-weight: 600;
}

.featured-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.35rem, 2.5vw, 1.85rem);
  font-weight: 700;
  line-height: 1.25;
  color: #f8f5ec;
  margin-bottom: 0.75rem;
}

.featured-title a:hover {
  color: #b6ff5c;
}

.featured-desc {
  font-size: 0.92rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1.5rem;
}

/* ── 2. Archive Section (Light Canvas) ────────────────────────────────────── */
.archive-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .archive-section {
    padding: 0 1.5rem;
  }
}

.categories-filter-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.category-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.85rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.82rem;
  font-weight: 600;
  color: #07080b;
}

.category-btn:hover {
  border-color: #07080b;
}

.category-btn.is-active {
  background: #07080b;
  color: #f8f5ec;
  border-color: #07080b;
}

.cat-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  padding: 0.15rem 0.4rem;
  background: #f4f4f5;
  border-radius: 3px;
  color: rgba(7, 8, 11, 0.6);
}

.is-active .cat-pill {
  background: rgba(255, 255, 255, 0.15);
  color: #b6ff5c;
}

.archive-header-wrap {
  margin-bottom: 2.5rem;
}

.archive-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #16a34a;
  margin-bottom: 0.75rem;
}

.archive-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.archive-desc {
  font-size: 1rem;
  color: rgba(7, 8, 11, 0.7);
  max-width: 720px;
}

.posts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .posts-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.post-card {
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 6px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.post-img-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.post-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.post-card:hover .post-img {
  transform: scale(1.03);
}

.post-cat-tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: rgba(7, 8, 11, 0.85);
  color: #b6ff5c;
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.2rem 0.5rem;
  border-radius: 3px;
}

.post-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.post-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: rgba(7, 8, 11, 0.5);
  margin-bottom: 0.5rem;
}

.post-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.post-title a:hover {
  color: #16a34a;
}

.post-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.7);
  margin-bottom: 1.25rem;
  flex: 1;
}

.read-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.8rem;
  font-weight: 600;
  color: #07080b;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.read-link:hover {
  color: #16a34a;
}

/* ── 3. Bottom CTA Section ────────────────────────────────────────────────── */
.insights-cta-section {
  padding: 0 1rem clamp(4rem, 6vw, 6rem) 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .insights-cta-section {
    padding: 0 1.5rem clamp(5rem, 6vw, 7rem) 1.5rem;
  }
}

.cta-inner-box {
  padding: clamp(3rem, 6vw, 5rem) 1.5rem;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.cta-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #b6ff5c;
  margin-bottom: 1rem;
}

.cta-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 700;
  line-height: 1.15;
  color: #f8f5ec;
  margin-bottom: 1.25rem;
}

.cta-desc {
  font-size: 1.05rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2.25rem;
}

.cta-button-cluster {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}
</style>
