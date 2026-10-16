<script setup lang="ts">
import { ref } from 'vue'

const localePath = useLocalePath()

interface Award {
  num: string
  name: string
  year: string
  desc: string
  image: string
  alt: string
}

const awards: Award[] = [
  {
    num: '01',
    name: 'Best Creative Agency',
    year: '2022',
    desc: 'Recognized for bold, strategy-driven creative work that helped brands break through saturated markets.',
    image: '/images/about/studio-founding.avif',
    alt: 'Studio founding and engineering architecture desk'
  },
  {
    num: '02',
    name: 'Excellence in Brand Design',
    year: '2023',
    desc: 'Awarded for crafting memorable identities that gave startups the visual edge to compete with industry leaders.',
    image: '/images/about/studio-expansion.avif',
    alt: 'Studio team expansion and architectural whiteboard'
  },
  {
    num: '03',
    name: 'Marketing Innovation Award',
    year: '2024',
    desc: 'Honored for building performance-driven campaigns that turned ad spend into consistent, scalable revenue.',
    image: '/images/about/studio-timeline-3.avif',
    alt: 'Marketing innovation and analytics'
  },
  {
    num: '04',
    name: 'Outstanding Digital Experience',
    year: '2025',
    desc: 'Celebrated for delivering end-to-end digital experiences — from strategy to launch — that set new benchmarks.',
    image: '/images/about/studio-timeline-4.avif',
    alt: 'Outstanding digital experiences'
  }
]

interface TimelineItem {
  year: string
  phase: string
  title: string
  desc: string
  achievement: string
  image: string
}

const timelineItems: TimelineItem[] = [
  {
    year: '2022',
    phase: 'PHASE 01',
    title: 'The Spark',
    desc: 'Three senior engineers with agency burnout built a studio that delivers sub-100ms architectures with zero fluff.',
    achievement: 'First 10 bespoke web systems shipped',
    image: '/images/about/studio-timeline-1.avif'
  },
  {
    year: '2023',
    phase: 'PHASE 02',
    title: 'Full Throttle',
    desc: 'Expanded into cross-platform mobile apps, real-time sync systems, and hardened API micro-architectures.',
    achievement: 'Flagship BioLearn & mobile expansion',
    image: '/images/about/studio-timeline-2.avif'
  },
  {
    year: '2024',
    phase: 'PHASE 03',
    title: 'Global & Local Reach',
    desc: 'Collaborated with clients across 12 countries. Shipped community open-source systems with offline durability.',
    achievement: 'Community systems & 12+ countries reach',
    image: '/images/about/studio-timeline-3.avif'
  },
  {
    year: '2025',
    phase: 'PHASE 04',
    title: 'Raising the Bar',
    desc: '50+ production systems shipped. Zero-hydration static pipelines, and strict senior-only engineer pods.',
    achievement: '50+ Projects shipped · 100% Senior Pod',
    image: '/images/about/studio-timeline-4.avif'
  }
]

const openAwards = ref<number[]>([0])

const toggleAward = (idx: number) => {
  if (openAwards.value.includes(idx)) {
    openAwards.value = openAwards.value.filter((i) => i !== idx)
  } else {
    openAwards.value.push(idx)
  }
}

const isAwardOpen = (idx: number) => openAwards.value.includes(idx)
</script>

<template>
  <section id="story" class="about-timeline-section" data-about-section>
    <div class="about-container">
      <span class="grid-cross cross--tl" aria-hidden="true">+</span>
      <span class="grid-cross cross--tr" aria-hidden="true">+</span>

      <!-- ── ROW 1: Header Band ────────────────────────────────────────────── -->
      <div class="band-row band-header">
        <aside class="band-rail">
          <div class="rail-tag">
            <span class="rail-label">ABOUT US</span>
          </div>
        </aside>

        <div class="band-main about-header-block">
          <div class="header-copy">
            <h2 class="about-title">Built Different. On Purpose.</h2>
            <p class="about-desc">
              Kairav Studio exists because average creative work is everywhere — and we're not interested in average.
            </p>
          </div>

          <AppButton to="/works" variant="dark" data-magnetic data-cursor-badge="WORKS">
            Explore Our Projects
          </AppButton>
        </div>
      </div>

      <!-- Horizontal Hairline Divider with Crosshairs -->
      <div class="hairline-divider" aria-hidden="true">
        <span class="divider-cross cross-left">+</span>
        <span class="divider-cross cross-mid">+</span>
        <span class="divider-cross cross-right">+</span>
      </div>

      <!-- ── ROW 2: Founder Band ───────────────────────────────────────────── -->
      <div class="band-row band-founder">
        <div class="band-rail rail-empty" aria-hidden="true" />

        <div class="band-main founder-band-main">
          <div class="founder-dossier-card" data-cursor-badge="FOUNDER">
            <div class="founder-photo-frame">
              <img
                src="/images/team/founder-ilham.avif"
                alt="Founder of Kairav Studio"
                class="founder-portrait"
                width="220"
                height="220"
                loading="lazy"
              />
            </div>

            <div class="founder-content-block">
              <div class="founder-role-tag">
                <span class="role-badge">STUDIO INISIATOR &amp; SYSTEM ARCHITECT</span>
              </div>

              <h3 class="founder-full-name">Ilham Kurniawan</h3>

              <blockquote class="founder-statement">
                “We started Kairav Studio because we were tired of seeing great brands settle for forgettable work. Every project we take on is a chance to prove that bold creative, sharp strategy, and relentless execution can change the trajectory of a business.”
              </blockquote>

              <p class="founder-bio-text">
                Fullstack web and mobile developer guiding technical delivery, architectural standards, and senior engineering culture across all studio initiatives.
              </p>

              <div class="founder-meta-links">
                <a href="https://github.com/ilhamkrnwan" target="_blank" rel="noopener noreferrer" class="founder-link">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                  <span>@ilhamkrnwan</span>
                </a>

                <a href="https://ilhamkrnwan.my.id" target="_blank" rel="noopener noreferrer" class="founder-link">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" x2="21" y1="14" y2="3"/>
                  </svg>
                  <span>Portfolio Site</span>
                </a>

                <NuxtLink :to="localePath('/teams')" class="teams-page-link">
                  <span>Meet the Senior Pod &rarr;</span>
                </NuxtLink>
              </div>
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

      <!-- ── ROW 3: Timeline Band ──────────────────────────────────────────── -->
      <div class="band-row band-timeline">
        <div class="band-rail rail-empty" aria-hidden="true" />

        <div class="band-main timeline-band-main" data-timeline-grid>
          <div class="timeline-cards-grid">
            <div
              v-for="item in timelineItems"
              :key="item.year"
              class="milestone-card"
              :data-cursor-badge="item.year"
            >
              <div class="milestone-head">
                <span class="milestone-year">{{ item.year }}</span>
                <span class="milestone-phase-badge">{{ item.phase }}</span>
              </div>

              <div class="milestone-media-frame">
                <img
                  :src="item.image"
                  :alt="item.title"
                  class="milestone-media-img"
                  loading="lazy"
                  width="600"
                  height="340"
                />
                <div class="milestone-media-overlay" />
                <span class="milestone-era-chip">{{ item.year }} ARCHIVE</span>
              </div>

              <h3 class="milestone-title">{{ item.title }}</h3>
              <p class="milestone-desc">{{ item.desc }}</p>

              <div class="milestone-achievement-pill">
                <span class="achievement-icon" aria-hidden="true">★</span>
                <span class="achievement-text">{{ item.achievement }}</span>
              </div>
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

      <!-- ── ROW 4: Awards Band ────────────────────────────────────────────── -->
      <div class="band-row band-awards">
        <div class="band-rail rail-empty" aria-hidden="true" />

        <div class="band-main awards-block" data-awards-group>
          <div class="awards-header">
            <h2 class="awards-title">Why Brands Call Us the #1 Creative Agency?</h2>
            <p class="awards-subtitle">
              Our work has been recognized by the industry's toughest critics.
            </p>
          </div>

          <div class="awards-table-header" aria-hidden="true">
            <span class="th-col col-no">No</span>
            <span class="th-col col-award">Recognition</span>
            <span class="th-col col-year">Year</span>
          </div>

          <div class="awards-list">
            <div
              v-for="(award, idx) in awards"
              :key="award.num"
              class="award-item"
              :class="{ 'is-expanded': isAwardOpen(idx) }"
              :data-award-item="idx + 1"
            >
              <button
                type="button"
                class="award-trigger"
                :aria-expanded="isAwardOpen(idx)"
                data-cursor-badge="AWARD"
                @click="toggleAward(idx)"
              >
                <span class="award-no">{{ award.num }}</span>
                <span class="award-name">{{ award.name }}</span>
                <span class="award-year">{{ award.year }}</span>
                <span class="award-toggle" aria-hidden="true">{{ isAwardOpen(idx) ? '×' : '+' }}</span>
              </button>

              <div class="award-collapse-wrapper" :class="{ 'is-open': isAwardOpen(idx) }">
                <div class="award-collapse-inner">
                  <div class="award-body">
                    <p class="award-desc">
                      {{ award.desc }}
                    </p>
                    <div class="award-media-frame">
                      <img
                        :src="award.image"
                        :alt="award.alt"
                        class="award-img"
                        width="1000"
                        height="450"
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
.about-timeline-section {
  position: relative;
  background-color: #f3f4ef;
  color: #071415;
  padding: 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .about-timeline-section {
    padding: 0 1.5rem;
  }
}

.about-container {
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

.about-header-block {
  padding: 2.5rem 1.5rem 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .about-header-block {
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

.about-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #071415;
  margin: 0 0 1rem 0;
}

.about-desc {
  font-size: 1rem;
  line-height: 1.6;
  color: #4a5658;
  margin: 0;
}

.dark-pill-btn {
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
  flex-shrink: 0;
}

.dark-pill-btn span:first-child {
  padding-right: 14px;
}

.dark-pill-btn:hover {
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

.dark-pill-btn:hover .btn-arrow-box {
  background-color: #ffffff;
  color: #07080b;
  transform: translateX(2px);
}

.founder-band-main {
  padding: 2rem 1.5rem;
}

@media (min-width: 1024px) {
  .founder-band-main {
    padding: 3rem;
  }
}

.founder-dossier-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
  padding: 1.75rem;
  border: 1px solid rgba(7, 20, 21, 0.1);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  border-radius: 4px;
  box-shadow: 0 4px 20px rgba(7, 20, 21, 0.04);
  transition: all 0.25s ease;
}

.founder-dossier-card:hover {
  border-color: rgba(7, 20, 21, 0.22);
  box-shadow: 0 10px 30px rgba(7, 20, 21, 0.06);
}

@media (min-width: 768px) {
  .founder-dossier-card {
    grid-template-columns: 220px 1fr;
    gap: 3rem;
    padding: 2.5rem;
  }
}

.founder-photo-frame {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  background-color: #071415;
  aspect-ratio: 1 / 1;
  max-width: 220px;
  border: 1px solid rgba(7, 20, 21, 0.12);
  box-shadow: 0 8px 24px rgba(7, 20, 21, 0.08);
}

.founder-portrait {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.founder-content-block {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.founder-role-tag .role-badge {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  font-weight: 700;
  color: #4f7d18;
  background: rgba(79, 125, 24, 0.08);
  padding: 0.2rem 0.55rem;
  border-radius: 3px;
  letter-spacing: 0.08em;
  display: inline-block;
}

.founder-full-name {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.8rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.founder-statement {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1.05rem, 1.8vw, 1.3rem);
  font-weight: 600;
  line-height: 1.5;
  font-style: italic;
  color: #071415;
  border-left: 2px solid #4f7d18;
  padding-left: 1.25rem;
  margin: 0.25rem 0;
}

.founder-bio-text {
  font-size: 0.92rem;
  line-height: 1.6;
  color: #556264;
  margin: 0;
}

.founder-meta-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  align-items: center;
  margin-top: 0.5rem;
}

.founder-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.8rem;
  color: #556264;
  text-decoration: none;
  transition: color 0.2s ease;
}

.founder-link:hover {
  color: #4f7d18;
}

.teams-page-link {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.8rem;
  font-weight: 700;
  color: #071415;
  text-decoration: none;
  transition: color 0.2s ease;
}

.teams-page-link:hover {
  color: #4f7d18;
}

/* ── Timeline Cards Band ─────────────────────────────────────────────────── */
.timeline-band-main {
  padding: 2rem 1.5rem;
}

@media (min-width: 1024px) {
  .timeline-band-main {
    padding: 3rem;
  }
}

.timeline-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .timeline-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1200px) {
  .timeline-cards-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.milestone-card {
  padding: 1.5rem;
  border: 1px solid rgba(7, 20, 21, 0.1);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  transition: all 0.25s ease;
}

.milestone-card:hover {
  border-color: rgba(7, 20, 21, 0.25);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(7, 20, 21, 0.06);
}

.milestone-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.milestone-year {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.15rem;
  font-weight: 700;
  color: #071415;
}

.milestone-phase-badge {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  font-weight: 700;
  color: #4f7d18;
  padding: 0.15rem 0.45rem;
  background: rgba(79, 125, 24, 0.08);
  border-radius: 3px;
  letter-spacing: 0.05em;
}

.milestone-media-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid rgba(7, 20, 21, 0.1);
  background-color: #071415;
}

.milestone-media-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.milestone-card:hover .milestone-media-img {
  transform: scale(1.04);
}

.milestone-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(7, 20, 21, 0.4) 0%, transparent 60%);
  pointer-events: none;
}

.milestone-era-chip {
  position: absolute;
  bottom: 0.5rem;
  left: 0.5rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.6rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(7, 8, 11, 0.8);
  padding: 0.15rem 0.4rem;
  border-radius: 2px;
  letter-spacing: 0.04em;
}

.milestone-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.milestone-desc {
  font-size: 0.85rem;
  line-height: 1.55;
  color: #4a5658;
  margin: 0;
  flex: 1;
}

.milestone-achievement-pill {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: #4f7d18;
  padding: 0.35rem 0.55rem;
  background: rgba(79, 125, 24, 0.06);
  border-radius: 3px;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  margin-top: auto;
}

.awards-block {
  display: flex;
  flex-direction: column;
}

.awards-header {
  padding: 2.5rem 1.5rem 1.5rem 1.5rem;
}

@media (min-width: 768px) {
  .awards-header {
    padding: 3.5rem 3rem 2rem 3rem;
  }
}

.awards-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1.8rem, 3.2vw, 2.75rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: #071415;
  margin: 0 0 0.85rem 0;
}

.awards-subtitle {
  font-size: 0.95rem;
  color: #556264;
  margin: 0;
}

.awards-table-header {
  display: none;
  padding: 0.85rem 3rem;
  border-top: 1px solid rgba(7, 20, 21, 0.1);
  border-bottom: 1px solid rgba(7, 20, 21, 0.1);
  background-color: rgba(7, 20, 21, 0.02);
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #617072;
}

@media (min-width: 768px) {
  .awards-table-header {
    display: grid;
    grid-template-columns: 80px 1fr 100px 30px;
  }
}

.awards-list {
  display: flex;
  flex-direction: column;
}

.award-item {
  border-bottom: 1px solid rgba(7, 20, 21, 0.1);
  transition: background-color 0.2s ease;
}

.award-item:last-child {
  border-bottom: none;
}

.award-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 60px 1fr auto 30px;
  align-items: center;
  padding: 1.25rem 1.5rem;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s ease;
}

@media (min-width: 768px) {
  .award-trigger {
    padding: 1.5rem 3rem;
    grid-template-columns: 80px 1fr 100px 30px;
  }
}

.award-trigger:hover {
  background-color: rgba(7, 20, 21, 0.02);
}

.award-no {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.82rem;
  font-weight: 700;
  color: #071415;
}

.award-name {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1rem, 1.8vw, 1.25rem);
  font-weight: 700;
  color: #071415;
  letter-spacing: -0.01em;
}

.award-year {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.8rem;
  color: #617072;
}

.award-item.is-expanded .award-toggle {
  transform: rotate(45deg);
}

.award-collapse-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.award-collapse-wrapper.is-open {
  grid-template-rows: 1fr;
}

.award-collapse-inner {
  overflow: hidden;
  min-height: 0;
}

.award-body {
  padding: 0 1.5rem 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .award-body {
    padding: 0 3rem 2.5rem 3rem;
    margin-left: 80px;
  }
}

.award-desc {
  font-size: 0.92rem;
  line-height: 1.6;
  color: #4a5658;
  max-width: 650px;
  margin: 0;
}

.award-media-frame {
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(7, 20, 21, 0.12);
  box-shadow: 0 10px 30px rgba(7, 20, 21, 0.08);
  background-color: #071415;
  max-width: 720px;
}

.award-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.award-media-frame:hover .award-img {
  transform: scale(1.02);
}
</style>
