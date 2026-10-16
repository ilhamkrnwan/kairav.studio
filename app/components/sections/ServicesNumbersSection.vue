<script setup lang="ts">
import { ref } from 'vue'

const localePath = useLocalePath()

interface ServiceItem {
  id: number
  title: string
  tags: string[]
  image: string
  alt: string
  desc: string
}

const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Startup Branding',
    tags: ['Branding', 'Identity', 'Positioning'],
    image: '/images/services/web-architecture.avif',
    alt: 'Fullstack web application architecture and Nuxt SSR',
    desc: 'We build brand identities from scratch — logo, voice, visuals, and strategy — so you launch with clarity and confidence.'
  },
  {
    id: 2,
    title: 'Web Design & Architecture',
    tags: ['UI/UX', 'Development', 'Conversion'],
    image: '/images/services/mobile-engineering.avif',
    alt: 'Cross-platform mobile application engineering and profiling',
    desc: 'We design and develop high-converting websites that look sharp, load fast, and turn visitors into paying customers.'
  },
  {
    id: 3,
    title: 'Digital Marketing & SEO',
    tags: ['SEO', 'Paid Ads', 'Social Media'],
    image: '/images/services/design-systems.avif',
    alt: 'Enterprise design system token catalog and component library',
    desc: 'We run targeted campaigns across search, social, and paid channels that drive real traffic and measurable ROI.'
  },
  {
    id: 4,
    title: 'Content Creation & Media',
    tags: ['Copywriting', 'Video', 'Storytelling'],
    image: '/images/services/performance-optimization.avif',
    alt: 'Core Web Vitals 100/100 speed optimization and telemetry',
    desc: 'We create scroll-stopping content — from brand films to social copy — that builds trust and keeps your audience engaged.'
  },
  {
    id: 5,
    title: 'AI Automation & Workflows',
    tags: ['Workflows', 'AI Tools', 'Efficiency'],
    image: '/images/services/cloud-devops.avif',
    alt: 'Cloud infrastructure and Kubernetes DevOps topology',
    desc: 'We integrate smart automation into your operational stack — email flows, lead scoring, and reporting — so you scale without overhead.'
  }
]

const openIndexes = ref<number[]>([0])

const toggleService = (idx: number) => {
  if (openIndexes.value.includes(idx)) {
    openIndexes.value = openIndexes.value.filter((i) => i !== idx)
  } else {
    openIndexes.value.push(idx)
  }
}

const isOpen = (idx: number) => openIndexes.value.includes(idx)
</script>

<template>
  <section id="services" class="services-numbers-section" data-services-numbers>
    <div class="section-container">
      <span class="grid-cross cross--tl" aria-hidden="true">+</span>
      <span class="grid-cross cross--tr" aria-hidden="true">+</span>

      <!-- PART 1: SERVICES ACCORDION -->
      <div class="band-row band-header">
        <aside class="band-rail">
          <div class="rail-tag">
            <span class="rail-label">SERVICES & OFFERINGS</span>
          </div>
        </aside>

        <div class="band-main services-header">
          <div class="header-copy">
            <h2 class="services-title">What We Do Best, And Then Some.</h2>
            <p class="services-desc">
              Strategy, design, content, and custom systems — all under one roof, all built to perform.
            </p>
          </div>

          <AppButton to="/services" variant="solid" data-magnetic data-cursor-badge="SERVICES">
            All Services
          </AppButton>
        </div>
      </div>

      <div class="hairline-divider" aria-hidden="true">
        <span class="divider-cross cross-left">+</span>
        <span class="divider-cross cross-mid">+</span>
        <span class="divider-cross cross-right">+</span>
      </div>

      <div class="band-row band-accordion">
        <div class="band-rail rail-empty" aria-hidden="true" />

        <div class="band-main services-accordion" data-services-accordion>
          <div
            v-for="(service, idx) in services"
            :key="service.id"
            class="service-item"
            :class="{ 'is-expanded': isOpen(idx) }"
            :data-service-item="service.id"
          >
            <button
              type="button"
              class="service-trigger"
              :aria-expanded="isOpen(idx)"
              data-cursor-badge="EXPAND"
              @click="toggleService(idx)"
            >
              <div class="service-trigger-left">
                <h3 class="service-title">{{ service.title }}</h3>
              </div>
              <div class="service-trigger-right">
                <div class="service-tag-pills">
                  <span v-for="tag in service.tags" :key="tag" class="service-tag">{{ tag }}</span>
                </div>
                <span class="service-toggle-icon" aria-hidden="true">{{ isOpen(idx) ? '×' : '+' }}</span>
              </div>
            </button>

            <div class="service-collapse-wrapper" :class="{ 'is-open': isOpen(idx) }">
              <div class="service-collapse-inner">
                <div class="service-body">
                  <div class="service-banner-frame">
                    <img
                      :src="service.image"
                      :alt="service.alt"
                      class="service-banner-img"
                      width="1200"
                      height="450"
                      loading="lazy"
                    />
                  </div>

                  <div class="service-expanded-footer">
                    <p class="service-expanded-desc">
                      {{ service.desc }}
                    </p>
                    <NuxtLink :to="localePath('/contact')" class="service-cta-link" data-cursor-badge="START">
                      <span>Get Started</span>
                      <span aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </span>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- PART 2: OUR NUMBERS -->
      <div class="hairline-divider" aria-hidden="true">
        <span class="divider-cross cross-left">+</span>
        <span class="divider-cross cross-mid">+</span>
        <span class="divider-cross cross-right">+</span>
      </div>

      <div class="numbers-block">

        <div class="numbers-main">
          <h2 class="numbers-headline">
            We don't just make things look good. We build systems that drive growth, spark engagement, and turn audiences into customers.
          </h2>

          <div class="stats-row">
            <div class="stat-col">
              <div class="stat-metric-wrap">
                <div class="stat-metric" data-counter-target="250" data-counter-suffix="+">250<span class="stat-plus">+</span></div>
                <div class="stat-gauge-track" aria-hidden="true">
                  <div class="stat-gauge-fill" data-gauge-percent="92" />
                </div>
              </div>
              <p class="stat-label">
                Projects shipped for brands that refuse to blend in.
              </p>
            </div>

            <div class="stat-col">
              <div class="stat-metric-wrap">
                <div class="stat-metric" data-counter-target="98" data-counter-suffix="%">98<span class="stat-plus">%</span></div>
                <div class="stat-gauge-track" aria-hidden="true">
                  <div class="stat-gauge-fill" data-gauge-percent="98" />
                </div>
              </div>
              <p class="stat-label">
                Client retention rate — they come back because it works.
              </p>
            </div>

            <div class="stat-col">
              <div class="stat-metric-wrap">
                <div class="stat-metric" data-counter-target="50" data-counter-suffix="k+">50k<span class="stat-plus">+</span></div>
                <div class="stat-gauge-track" aria-hidden="true">
                  <div class="stat-gauge-fill" data-gauge-percent="85" />
                </div>
              </div>
              <p class="stat-label">
                Monthly visitors driven through high-impact creative work.
              </p>
            </div>

            <div class="stat-video-col">
              <div class="stat-video-card" data-cursor-badge="PLAY" data-magnetic>
                <img
                  src="/images/services/capability-matrix.avif"
                  alt="Kairav Studio 3D isometric engineering capability matrix"
                  class="stat-video-thumb"
                  width="400"
                  height="400"
                  loading="lazy"
                />
                <div class="stat-play-btn" aria-label="Play showcase reel">
                  <span class="play-arrow" aria-hidden="true">▶</span>
                </div>
              </div>
              <p class="stat-video-caption">Watch how we scale up businesses.</p>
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
.services-numbers-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: 0 1rem;
  overflow: hidden;
  isolation: isolate;
}

@media (min-width: 640px) {
  .services-numbers-section {
    padding: 0 1.5rem;
  }
}

.section-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  border-left: 1px solid rgba(255, 255, 255, 0.08);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background-color: rgba(7, 8, 11, 0.78);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.grid-cross {
  position: absolute;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 13px;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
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
  background-color: rgba(255, 255, 255, 0.08);
  z-index: 2;
}

.divider-cross {
  position: absolute;
  top: -7px;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 13px;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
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

.band-rail {
  padding: 2rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 1024px) {
  .band-rail {
    padding: 3.5rem 1.5rem;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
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
  color: #94a3b8;
}

.band-main {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.services-header {
  padding: 2.5rem 1.5rem 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .services-header {
    padding: 3.5rem 3rem 2.5rem 3rem;
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2.5rem;
  }
}

.header-copy {
  max-width: 720px;
}

.services-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #f8f5ec;
  margin: 0 0 1rem 0;
}

.services-desc {
  font-size: 1rem;
  line-height: 1.6;
  color: #94a3b8;
  margin: 0;
}

.clonix-action-btn {
  display: inline-flex;
  align-items: center;
  background-color: #f8f5ec;
  color: #07080b;
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 0.92rem;
  font-weight: 600;
  padding: 3px 3px 3px 18px;
  border-radius: 4px;
  text-decoration: none;
  transition: all 0.2s ease;
  align-self: flex-start;
  flex-shrink: 0;
}

.clonix-action-btn span:first-child {
  padding-right: 14px;
}

.clonix-action-btn:hover {
  background-color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 20px rgba(255, 255, 255, 0.25);
}

.btn-arrow-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  background-color: #07080b;
  color: #ffffff;
  border-radius: 3px;
  font-size: 0.85rem;
  transition: transform 0.2s ease;
}

.clonix-action-btn:hover .btn-arrow-box {
  transform: translateX(2px);
}

.services-accordion {
  display: flex;
  flex-direction: column;
}

.service-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: background-color 0.2s ease;
}

.service-item:last-child {
  border-bottom: none;
}

.service-trigger {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem 1.5rem;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s ease;
}

@media (min-width: 768px) {
  .service-trigger {
    padding: 1.75rem 3rem;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.service-trigger:hover {
  background-color: rgba(255, 255, 255, 0.02);
}

.service-trigger-left {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.service-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1.2rem, 2.2vw, 1.65rem);
  font-weight: 700;
  color: #f8f5ec;
  letter-spacing: -0.02em;
  margin: 0;
}

.service-trigger-right {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.service-tag-pills {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.service-tag {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.7rem;
  padding: 0.25rem 0.6rem;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  color: #94a3b8;
}

.service-toggle-icon {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.5rem;
  font-weight: 400;
  color: #f8f5ec;
  line-height: 1;
  user-select: none;
  min-width: 1.5rem;
  text-align: right;
  transition: transform 0.2s ease;
}

.service-item.is-expanded .service-toggle-icon {
  transform: rotate(45deg);
}

.service-collapse-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.service-collapse-wrapper.is-open {
  grid-template-rows: 1fr;
}

.service-collapse-inner {
  overflow: hidden;
  min-height: 0;
}

.service-body {
  padding: 0 1.5rem 2.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .service-body {
    padding: 0 3rem 3rem 3rem;
  }
}

.service-banner-frame {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.5);
  background-color: #0d1117;
}

.service-banner-img {
  width: 100%;
  height: auto;
  max-height: 380px;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.service-banner-frame:hover .service-banner-img {
  transform: scale(1.015);
}

.service-expanded-footer {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .service-expanded-footer {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.service-expanded-desc {
  font-size: 0.95rem;
  line-height: 1.65;
  color: #94a3b8;
  max-width: 700px;
  margin: 0;
}

.service-cta-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #f8f5ec;
  text-decoration: none;
  flex-shrink: 0;
  transition: gap 0.2s ease, color 0.2s ease;
}

.service-cta-link:hover {
  gap: 0.75rem;
  color: #ffffff;
}

.numbers-block {
  position: relative;
  width: 100%;
}

.numbers-main {
  padding: 3rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  width: 100%;
}

@media (min-width: 768px) {
  .numbers-main {
    padding: 3.75rem 3rem 4.5rem 3rem;
  }
}

@media (min-width: 1024px) {
  .numbers-main {
    padding: 4.5rem 4rem 5rem 4rem;
    gap: 3.5rem;
  }
}

.numbers-headline {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1.6rem, 2.8vw, 2.4rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.03em;
  color: #f8f5ec;
  max-width: 1040px;
  margin: 0;
}

.stats-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

@media (min-width: 640px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .stats-row {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.75rem;
  }
}

.stat-col {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-right: 1rem;
}

@media (min-width: 1024px) {
  .stat-col {
    border-right: 1px solid rgba(255, 255, 255, 0.08);
  }
}

.stat-metric-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.stat-gauge-track {
  position: relative;
  width: 100%;
  max-width: 160px;
  height: 3px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  overflow: hidden;
}

.stat-gauge-fill {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.35), #ffffff);
  border-radius: 999px;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.35);
  transition: width 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.stat-metric {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2.5rem, 3.5vw, 3.25rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #f8f5ec;
}

.stat-plus {
  color: #f8f5ec;
  font-weight: 400;
  opacity: 0.85;
}

.stat-label {
  font-size: 0.88rem;
  line-height: 1.6;
  color: #8b9bb4;
  margin: 0;
}

.stat-video-col {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.stat-video-card {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  background-color: #0d1117;
  aspect-ratio: 16 / 10;
}

.stat-video-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(0.85);
  transition: transform 0.3s ease, filter 0.3s ease;
}

.stat-video-card:hover .stat-video-thumb {
  transform: scale(1.04);
  filter: brightness(0.95);
}

.stat-play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(7, 8, 11, 0.65);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f8f5ec;
  font-size: 0.8rem;
  transition: all 0.2s ease;
}

.stat-video-card:hover .stat-play-btn {
  background-color: #ffffff;
  color: #07080b;
  border-color: #ffffff;
  transform: translate(-50%, -50%) scale(1.1);
}

.stat-video-caption {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.75rem;
  color: #8b9bb4;
  line-height: 1.4;
  margin: 0;
}
</style>
