<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import { blogPosts } from '~/data/blog'
import type { BlogPost } from '~/data/blog'

const route = useRoute()
const slug = computed(() => (route.params.slug as string) || '')

const post = computed<BlogPost>(() => {
  const found = blogPosts.find((p) => p.slug === slug.value)
  return found || blogPosts[0]!
})

const related = computed(() => {
  return blogPosts.filter((p) => p.slug !== post.value.slug)
})

const postImages: Record<string, string> = {
  'why-fast-websites-still-matter': '/images/blog/why-fast-websites-still-matter.avif',
  'building-with-an-open-source-spirit': '/images/blog/building-with-an-open-source-spirit.avif',
  'seo-and-geo-for-modern-brands': '/images/blog/seo-and-geo-for-modern-brands.avif'
}

const heroImage = computed(() => {
  return postImages[post.value.slug] || 'https://framerusercontent.com/images/1Kse6ZxZaIqYjLtJebeRYG2G8s.png?width=1376&height=768'
})

const { setPageSeo, setArticleSchema } = useSeoSchema()

watchEffect(() => {
  setPageSeo({
    title: `${post.value.title} — Engineering Insight`,
    description: post.value.description,
    image: heroImage.value,
    type: 'article',
    publishedTime: post.value.date
  })

  setArticleSchema({
    title: post.value.title,
    description: post.value.description,
    slug: post.value.slug,
    date: post.value.date,
    category: post.value.category,
    image: heroImage.value
  })
})
</script>

<template>
  <main class="insight-single-page">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. DARK BLUEPRINT HERO (#07080b)                                        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="insight-hero-section" aria-label="Dispatch Header">
      <div class="insight-container">
        <!-- Top Telemetry Header Bar -->
        <div class="insight-telemetry-bar">
          <div class="telemetry-left">
            <span class="telemetry-text">STATUS: PUBLISHED DISPATCH</span>
            <span class="telemetry-sep">·</span>
            <span class="telemetry-text">ID: {{ post.slug.toUpperCase() }}</span>
            <span class="telemetry-sep">·</span>
            <span class="telemetry-text">{{ post.date }}</span>
          </div>
          <div class="telemetry-right">
            <span class="telemetry-text">DISCIPLINE: {{ post.category.toUpperCase() }}</span>
            <span class="telemetry-sep">·</span>
            <span class="telemetry-text">{{ post.readingTime.toUpperCase() }}</span>
          </div>
          <span class="grid-cross cross--tl" aria-hidden="true">+</span>
          <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        </div>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Dispatch Spec
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Verified Finding
            </div>

            <div class="dispatch-meta-card">
              <span class="meta-label">READING TIME</span>
              <span class="meta-val">{{ post.readingTime }}</span>
              <span class="meta-desc">High signal density. Practical takeaways.</span>
            </div>

            <div class="dispatch-meta-card">
              <span class="meta-label">PRIMARY DISCIPLINE</span>
              <span class="meta-val font-accent text-[#b6ff5c]">{{ post.category }}</span>
              <span class="meta-desc">Ground truth from production systems.</span>
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="insight-meta-top">
              <nav class="insight-breadcrumbs" aria-label="Breadcrumbs">
                <NuxtLink to="/insights">Insights</NuxtLink>
                <span class="crumb-sep">/</span>
                <span class="crumb-cat">{{ post.category }}</span>
              </nav>

              <span class="insight-badge-pill">
                ENGINEERING NOTE
              </span>
            </div>

            <h1 class="insight-hero-title">
              {{ post.title }}
            </h1>

            <p class="insight-hero-summary">
              {{ post.description }}
            </p>

            <!-- Featured Image Frame -->
            <div class="insight-image-frame">
              <span class="frame-tag">DISPATCH ATTACHMENT</span>
              <img
                :src="heroImage"
                :alt="post.title"
                class="insight-hero-img"
                loading="eager"
              />
              <div class="frame-caption">
                <span>{{ post.slug.toUpperCase() }} · PRODUCTION DIAGNOSTIC</span>
                <span>{{ post.date }} · KAIRAV STUDIO LABS</span>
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
    <!-- 2. ARTICLE ESSAY BODY (Light Canvas #f8f5ec)                            -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="article-body-section" aria-label="Article Content">
      <div class="insight-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Outline
            </div>

            <div class="sections-toc-list">
              <span class="toc-label">SECTIONS:</span>
              <div
                v-for="(sec, sIdx) in post.sections"
                :key="sec.heading"
                class="toc-item"
              >
                <span class="toc-num">0{{ sIdx + 1 }}</span>
                <span class="toc-heading">{{ sec.heading }}</span>
              </div>
            </div>

            <div class="share-box">
              <span class="toc-label">ACTION:</span>
              <AppButton to="/contact" variant="outline" size="sm">
                Discuss This Topic
              </AppButton>
            </div>
          </aside>

          <!-- Right Main Article Body -->
          <div class="band-main main-light">
            <div class="article-content-wrapper">
              <div
                v-for="(sec, sIdx) in post.sections"
                :key="sec.heading"
                class="article-section-block"
              >
                <div class="section-marker">
                  <span class="marker-num">0{{ sIdx + 1 }}</span>
                  <span class="marker-line"></span>
                </div>

                <h2 class="section-heading">{{ sec.heading }}</h2>
                <div class="section-body-text">
                  <p>{{ sec.body }}</p>
                </div>
              </div>

              <!-- Author Box -->
              <div class="author-dossier-card">
                <div class="author-avatar-wrap">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=face"
                    alt="Kairav Studio Engineering Lead"
                    class="author-avatar"
                    width="64"
                    height="64"
                  />
                </div>
                <div class="author-info">
                  <span class="author-tag">PUBLISHED BY</span>
                  <h4 class="author-name">Kairav Studio Systems Core</h4>
                  <p class="author-desc">
                    Written by senior engineers from our Yogyakarta lab. We design and deliver sub-100ms web systems, mobile applications, and AI pipelines.
                  </p>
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
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 3. RELATED DISPATCHES (Dark Obsidian #07080b)                          -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="related-dispatches-section" aria-label="Other Dispatches">
      <div class="insight-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              More Reading
            </div>
            <div class="rail-live-badge">
              Related Notes
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="section-header-wrap">
              <div class="header-split-row">
                <div>
                  <span class="section-eyebrow">02 · ARCHIVED DISPATCHES</span>
                  <h2 class="section-title text-light">Continue Reading.</h2>
                </div>
                <AppButton to="/insights" variant="outline" size="sm">
                  View All Dispatches →
                </AppButton>
              </div>
            </div>

            <div class="related-grid grid grid-cols-1 md:grid-cols-2 gap-4">
              <PostCard
                v-for="rel in related"
                :key="rel.slug"
                :post="rel"
                compact
              />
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
    <!-- 4. BOTTOM CTA BANNER                                                    -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="insight-cta-section" aria-label="Get in Touch">
      <div class="insight-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>

        <div class="cta-inner-box">
          <span class="cta-eyebrow">HAVE A SYSTEM TO ARCHITECT?</span>
          <h2 class="cta-title">
            Let's Engineer Your Production Platform.
          </h2>
          <p class="cta-desc">
            Partner directly with our senior leads. Tell us your goals, performance targets, or MVP timeline.
          </p>

          <div class="cta-button-cluster">
            <AppButton to="/contact" variant="lime" size="lg">
              Start Project Inquiry
            </AppButton>
            <AppButton to="/works" variant="outline" size="lg">
              View Shipped Case Studies
            </AppButton>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.insight-single-page {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

.insight-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .insight-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.insight-container {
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

.insight-telemetry-bar {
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

.telemetry-left,
.telemetry-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.telemetry-sep {
  opacity: 0.4;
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

.dispatch-meta-card {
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

.insight-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.insight-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
}

.insight-breadcrumbs a {
  color: #b6ff5c;
}

.insight-badge-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.1);
  border: 1px solid rgba(182, 255, 92, 0.3);
  color: #b6ff5c;
  letter-spacing: 0.08em;
}

.insight-hero-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.insight-hero-summary {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 2rem;
  max-width: 860px;
}

.insight-image-frame {
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #000;
  overflow: hidden;
  border-radius: 4px;
}

.frame-tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: rgba(7, 8, 11, 0.85);
  color: #b6ff5c;
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.25rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 5;
}

.insight-hero-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.frame-caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 1rem;
  background: rgba(7, 8, 11, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  color: rgba(255, 255, 255, 0.6);
}

/* ── 2. Article Body (Light Canvas) ───────────────────────────────────────── */
.article-body-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .article-body-section {
    padding: 0 1.5rem;
  }
}

.sections-toc-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.toc-label {
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: rgba(7, 8, 11, 0.45);
}

.toc-item {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.toc-num {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  color: #16a34a;
}

.toc-heading {
  font-size: 0.82rem;
  font-weight: 600;
  color: #07080b;
}

.share-box {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.article-content-wrapper {
  max-width: 780px;
}

.article-section-block {
  margin-bottom: 3.5rem;
}

.section-marker {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.marker-num {
  font-family: var(--font-mono, monospace);
  font-size: 0.9rem;
  font-weight: 700;
  color: #16a34a;
}

.marker-line {
  height: 1px;
  width: 40px;
  background: rgba(7, 8, 11, 0.15);
}

.section-heading {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.4rem, 2.5vw, 1.85rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 1.25rem;
}

.section-body-text {
  font-size: 1.05rem;
  line-height: 1.75;
  color: rgba(7, 8, 11, 0.85);
}

.author-dossier-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.75rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 6px;
  margin-top: 3rem;
}

.author-avatar {
  border-radius: 9999px;
  border: 2px solid #07080b;
}

.author-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  color: rgba(7, 8, 11, 0.5);
  display: block;
}

.author-name {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.35rem;
}

.author-desc {
  font-size: 0.82rem;
  line-height: 1.5;
  color: rgba(7, 8, 11, 0.7);
}

/* ── 3. Related Dispatches (Dark Canvas) ───────────────────────────────────── */
.related-dispatches-section {
  padding: 0 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .related-dispatches-section {
    padding: 0 1.5rem;
  }
}

.header-split-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.section-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #b6ff5c;
  margin-bottom: 0.5rem;
}

.section-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  color: #f8f5ec;
}

.text-light {
  color: #f8f5ec !important;
}

.related-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .related-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.related-post-card {
  padding: 1.75rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
}

.related-post-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: #b6ff5c;
}

.rel-cat {
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  color: #b6ff5c;
  letter-spacing: 0.06em;
  margin-bottom: 0.5rem;
}

.rel-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.2rem;
  font-weight: 700;
  color: #f8f5ec;
  margin-bottom: 0.5rem;
}

.rel-desc {
  font-size: 0.85rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.65);
  margin-bottom: 1.25rem;
}

.rel-link {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: #b6ff5c;
}

/* ── 4. Bottom CTA Section ────────────────────────────────────────────────── */
.insight-cta-section {
  padding: 0 1rem clamp(4rem, 6vw, 6rem) 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .insight-cta-section {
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
