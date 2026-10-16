<script setup lang="ts">
import { ref } from 'vue'

const localePath = useLocalePath()

interface SubItem {
  title: string
  text: string
}

interface FeatureItem {
  num: string
  title: string
  summary: string
  subItems: SubItem[]
  image: string
  alt: string
}

const features: FeatureItem[] = [
  {
    num: '01',
    title: 'Strategy-First Creative',
    summary: 'Every project begins with a clear strategy — so every design choice, campaign, and deliverable serves your goals.',
    subItems: [
      { title: 'Brand Positioning', text: 'Define your market edge' },
      { title: 'Campaign Planning', text: 'Map goals to execution' },
      { title: 'Audience Research', text: "Know who you're reaching" }
    ],
    image: '/images/features/precision-engineering.avif',
    alt: 'Strategy whiteboard and microservices architecture planning'
  },
  {
    num: '02',
    title: 'High-Impact Design',
    summary: 'We design everything from websites to pitch decks — with a focus on clarity, conversion, and visual storytelling.',
    subItems: [
      { title: 'Web & UI Design', text: 'Websites that convert and impress' },
      { title: 'Brand Identity', text: 'Visuals and systems that stick' },
      { title: 'Design Systems', text: 'Scalable components for long-term speed' }
    ],
    image: '/images/features/bulletproof-performance.avif',
    alt: 'High impact web and interface design telemetry'
  },
  {
    num: '03',
    title: 'Performance Marketing & AI',
    summary: 'We run data-driven campaigns across paid, organic, and AI search — turning digital budgets into predictable growth engines.',
    subItems: [
      { title: 'Paid Advertising', text: 'Maximize every dollar on Meta & Google' },
      { title: 'SEO & AI Discovery', text: 'Rank and drive discovery across AI assistants' },
      { title: 'Automated Workflows', text: 'Integrate tools for hands-off operational scale' }
    ],
    image: '/images/features/lifecycle-partnership.avif',
    alt: 'Performance analytics and automated deployment workflows'
  }
]

const openIndexes = ref<number[]>([0])

const toggleAccordion = (idx: number) => {
  if (openIndexes.value.includes(idx)) {
    openIndexes.value = openIndexes.value.filter((i) => i !== idx)
  } else {
    openIndexes.value.push(idx)
  }
}

const isOpen = (idx: number) => openIndexes.value.includes(idx)
</script>

<template>
  <section id="about" class="why-choose-section" data-why-choose>
    <div class="why-choose-container">
      <span class="grid-cross cross--tl" aria-hidden="true">+</span>
      <span class="grid-cross cross--tr" aria-hidden="true">+</span>

      <!-- ── ROW 1: Header Band ────────────────────────────────────────────── -->
      <div class="band-row band-header">
        <aside class="band-rail">
          <div class="rail-tag">
            <span class="rail-label">CHOOSE KAIRAV?</span>
          </div>
        </aside>

        <div class="band-main why-choose-header">
          <div class="header-main-flex">
            <div class="header-copy">
              <h2 class="why-choose-title">
                We combine bold creativity with strategy to drive actual results.
              </h2>
              <p class="why-choose-desc">
                From brand identity to custom web architecture and AI automation, every decision we make is rooted in your business goals — not trends, not guesswork.
              </p>

              <div class="proof-stack">
                <div class="avatar-group">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces&q=80"
                    alt="Founder"
                    class="avatar-img"
                    width="36"
                    height="36"
                    loading="lazy"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=faces&q=80"
                    alt="Tech Lead"
                    class="avatar-img"
                    width="36"
                    height="36"
                    loading="lazy"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=96&h=96&fit=crop&crop=faces&q=80"
                    alt="Designer"
                    class="avatar-img"
                    width="36"
                    height="36"
                    loading="lazy"
                  />
                </div>
                <div class="proof-meta">
                  <div class="proof-stars" aria-label="Rated 4.9 stars out of 5">
                    <span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span>
                    <span class="rating-num">4.9</span>
                  </div>
                  <span class="proof-label">Trusted by 50+ Modern Teams</span>
                </div>
              </div>
            </div>

            <div class="header-action">
              <AppButton to="/services" variant="dark" size="md" class="why-choose-btn" data-magnetic data-cursor-badge="EXPLORE">
                Explore Solutions
              </AppButton>
            </div>
          </div>
        </div>
      </div>

      <!-- Horizontal Hairline Divider with Crosshairs -->
      <div class="hairline-divider" aria-hidden="true">
        <span class="divider-cross cross-left">+</span>
        <span class="divider-cross cross-mid">+</span>
        <span class="divider-cross cross-right">+</span>
      </div>

      <!-- ── ROW 2: Accordion Band ─────────────────────────────────────────── -->
      <div class="band-row band-features">
        <div class="band-rail rail-empty" aria-hidden="true" />

        <div class="band-main features-accordion" data-accordion-group>
            <div
              v-for="(item, idx) in features"
              :key="item.num"
              class="accordion-item"
              :class="{ 'is-expanded': isOpen(idx) }"
              :data-accordion-item="idx + 1"
            >
              <button
                type="button"
                class="accordion-trigger"
                :aria-expanded="isOpen(idx)"
                data-cursor-badge="EXPAND"
                @click="toggleAccordion(idx)"
              >
                <div class="trigger-left">
                  <span class="item-number">{{ item.num }}</span>
                  <span class="item-title">{{ item.title }}</span>
                </div>
                <span class="item-toggle-icon" aria-hidden="true">{{ isOpen(idx) ? '×' : '+' }}</span>
              </button>

              <div class="accordion-collapse-wrapper" :class="{ 'is-open': isOpen(idx) }">
                <div class="accordion-collapse-inner">
                  <div class="accordion-body">
                    <p class="item-summary">
                      {{ item.summary }}
                    </p>

                    <div class="item-expanded-grid">
                      <div class="item-sublist">
                        <div
                          v-for="sub in item.subItems"
                          :key="sub.title"
                          class="sublist-item"
                        >
                          <h4 class="sublist-title">{{ sub.title }}</h4>
                          <p class="sublist-text">{{ sub.text }}</p>
                        </div>

                        <NuxtLink :to="localePath('/services')" class="sublist-cta" data-cursor-badge="MORE">
                          <span>Explore More</span>
                          <span aria-hidden="true">
                            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                              <path d="M3 8h10M9 4l4 4-4 4" />
                            </svg>
                          </span>
                        </NuxtLink>
                      </div>

                      <div class="item-media-card">
                        <img
                          :src="item.image"
                          :alt="item.alt"
                          class="item-media-img"
                          width="688"
                          height="384"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      <span class="grid-cross cross--bl" aria-hidden="true">+</span>
      <span class="grid-cross cross--br" aria-hidden="true">+</span>
    </div>
  </section>
</template>

<style scoped>
.why-choose-section {
  position: relative;
  background-color: #f3f4ef;
  color: #071415;
  padding: 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .why-choose-section {
    padding: 0 1.5rem;
  }
}

.why-choose-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  border-left: 1px solid rgba(7, 20, 21, 0.1);
  border-right: 1px solid rgba(7, 20, 21, 0.1);
  border-top: 1px solid rgba(7, 20, 21, 0.1);
  border-bottom: 1px solid rgba(7, 20, 21, 0.1);
  background-color: #f3f4ef;
}

.grid-cross {
  position: absolute;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 13px;
  line-height: 1;
  color: rgba(7, 20, 21, 0.35);
  pointer-events: none;
  z-index: 10;
  user-select: none;
}

.cross--tl { top: -7px; left: -5px; }
.cross--tr { top: -7px; right: -5px; }
.cross--bl { bottom: -7px; left: -5px; }
.cross--br { bottom: -7px; right: -5px; }

.hairline-divider {
  position: relative;
  width: 100%;
  height: 1px;
  background-color: rgba(7, 20, 21, 0.1);
  z-index: 2;
}

.divider-cross {
  position: absolute;
  top: -7px;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 13px;
  line-height: 1;
  color: rgba(7, 20, 21, 0.35);
  user-select: none;
}

.cross-left { left: -5px; }
.cross-mid {
  left: 20%;
  transform: translateX(-50%);
  display: none;
}
.cross-right { right: -5px; }

@media (min-width: 1024px) {
  .cross-mid {
    display: block;
  }
}

/* ── Band Rows Architecture ───────────────────────────────────────────────── */
.band-row {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 1024px) {
  .band-row {
    grid-template-columns: 20% 80%;
  }
}

/* ── Left Rail Cell ───────────────────────────────────────────────────────── */
.band-rail {
  padding: 2rem 1.5rem;
  border-bottom: 1px solid rgba(7, 20, 21, 0.08);
}

@media (min-width: 1024px) {
  .band-rail {
    padding: 3.5rem 1.5rem;
    border-right: 1px solid rgba(7, 20, 21, 0.1);
    border-bottom: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.band-rail.rail-empty {
  display: none;
}

@media (min-width: 1024px) {
  .band-rail.rail-empty {
    display: flex;
    padding: 0;
  }
}

.rail-tag {
  display: inline-flex;
  align-items: center;
}

@media (min-width: 1024px) {
  .rail-tag {
    writing-mode: vertical-lr;
    transform: rotate(180deg);
  }
}

.rail-label {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #4a5658;
}

.band-main {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.why-choose-header {
  padding: 2.5rem 1.5rem 2rem 1.5rem;
}

@media (min-width: 768px) {
  .why-choose-header {
    padding: 3.5rem 3rem 2.5rem 3rem;
  }
}

.header-main-flex {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .header-main-flex {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2.5rem;
  }
}

.header-copy {
  max-width: 720px;
}

.why-choose-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #071415;
  margin: 0 0 1rem 0;
}

.why-choose-desc {
  font-size: 1rem;
  line-height: 1.65;
  color: #4a5658;
  max-width: 680px;
  margin: 0;
}

.header-action {
  flex-shrink: 0;
  align-self: flex-start;
}

@media (min-width: 768px) {
  .header-action {
    align-self: flex-end;
  }
}

.proof-stack {
  margin-top: 1.75rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.avatar-group {
  display: flex;
  align-items: center;
}

.avatar-img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #f3f4ef;
  object-fit: cover;
  margin-left: -10px;
}

.avatar-img:first-child {
  margin-left: 0;
}

.proof-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.proof-stars {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  color: #1a2a2b;
  font-size: 0.85rem;
}

.proof-stars .star {
  color: #d4af37;
}

.rating-num {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.8rem;
  font-weight: 700;
  margin-left: 0.25rem;
}

.proof-label {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  color: #617072;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.why-choose-btn {
  display: inline-flex;
  align-items: center;
  background-color: #071415;
  color: #f8f5ec;
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 0.92rem;
  font-weight: 600;
  padding: 3px 3px 3px 18px;
  border-radius: 4px;
  text-decoration: none;
  transition: all 0.2s ease;
  align-self: flex-start;
}

.why-choose-btn span:first-child {
  padding-right: 14px;
}

.why-choose-btn:hover {
  background-color: #12282a;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(7, 20, 21, 0.15);
}

.btn-arrow-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  background-color: rgba(255, 255, 255, 0.12);
  border-radius: 3px;
  font-size: 0.85rem;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.why-choose-btn:hover .btn-arrow-box {
  background-color: #ffffff;
  color: #07080b;
  transform: translateX(2px);
}

.section-divider-line {
  position: relative;
  width: 100%;
  height: 1px;
  background-color: rgba(7, 20, 21, 0.1);
}

.divider-cross {
  position: absolute;
  top: -7px;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 13px;
  line-height: 1;
  color: rgba(7, 20, 21, 0.35);
  user-select: none;
}

.cross-left { left: 0; }
.cross-right { right: 0; }

.features-accordion {
  display: flex;
  flex-direction: column;
}

.accordion-item {
  border-bottom: 1px solid rgba(7, 20, 21, 0.1);
  transition: background-color 0.2s ease;
}

.accordion-item:last-child {
  border-bottom: none;
}

.accordion-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 1.5rem;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s ease;
}

@media (min-width: 768px) {
  .accordion-trigger {
    padding: 1.75rem 3rem;
  }
}

.accordion-trigger:hover {
  background-color: rgba(7, 20, 21, 0.02);
}

.trigger-left {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.item-number {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.35rem;
  font-weight: 700;
  color: #071415;
  letter-spacing: -0.02em;
  min-width: 2rem;
}

.item-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1.2rem, 2vw, 1.6rem);
  font-weight: 700;
  color: #071415;
  letter-spacing: -0.02em;
}

.item-toggle-icon {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.5rem;
  font-weight: 400;
  color: #071415;
  transition: transform 0.2s ease;
  user-select: none;
  line-height: 1;
}

.accordion-item.is-expanded .item-toggle-icon {
  transform: rotate(45deg);
}

.accordion-collapse-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.accordion-collapse-wrapper.is-open {
  grid-template-rows: 1fr;
}

.accordion-collapse-inner {
  overflow: hidden;
  min-height: 0;
}

.accordion-body {
  padding: 0 1.5rem 2.25rem 1.5rem;
}

@media (min-width: 768px) {
  .accordion-body {
    padding: 0 3rem 3rem 3rem;
  }
}

.item-summary {
  font-size: 0.95rem;
  line-height: 1.65;
  color: #4a5658;
  max-width: 720px;
  margin: 0 0 2rem 0;
}

@media (min-width: 768px) {
  .item-summary {
    margin-left: 3.5rem;
  }
}

.item-expanded-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
}

@media (min-width: 900px) {
  .item-expanded-grid {
    grid-template-columns: 0.9fr 1.1fr;
    margin-left: 3.5rem;
  }
}

.item-sublist {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.sublist-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid rgba(7, 20, 21, 0.07);
}

.sublist-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.sublist-text {
  font-size: 0.88rem;
  color: #556264;
  margin: 0;
}

.sublist-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #071415;
  text-decoration: none;
  transition: gap 0.2s ease, color 0.2s ease;
}

.sublist-cta:hover {
  gap: 0.75rem;
  color: #4f7d18;
}

.item-media-card {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(7, 20, 21, 0.12);
  box-shadow: 0 10px 30px rgba(7, 20, 21, 0.08);
  background-color: #071415;
}

.item-media-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.item-media-card:hover .item-media-img {
  transform: scale(1.02);
}
</style>
