<script setup lang="ts">
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import { contributors } from '~/data/contributors'

const localePath = useLocalePath()

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'About Studio — Philosophy, Craft & Architecture',
  description: 'Learn about Kairav Studio: our design-led engineering ethos, open-source mindset, 4-stage studio evolution, and commitment to sub-100ms web systems in Yogyakarta.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

const studioValues = [
  {
    num: '01',
    tag: 'Simplicity',
    title: 'Clarity Before Complexity',
    desc: 'We reject premature abstractions, unnecessary dependencies, and framework theater. The simplest, most transparent architecture that solves the problem is always superior.',
    points: [
      'Zero unnecessary npm dependencies',
      'Readable, self-documenting codebases',
      'Predictable state without cognitive overhead'
    ]
  },
  {
    num: '02',
    tag: 'Latency',
    title: 'Performance as Brand Authority',
    desc: 'Speed is not just a technical metric; it is the visceral first impression of your company. Sub-100ms response times communicate precision, engineering respect, and credibility.',
    points: [
      '100/100 target Core Web Vitals',
      'Sub-100ms server response & edge delivery',
      'Minimal main-thread JavaScript execution'
    ]
  },
  {
    num: '03',
    tag: 'Openness',
    title: 'Open Source Spirit & Total IP Ownership',
    desc: 'We build in the open. Our engineering patterns are publicly inspectable, our utilities are shared, and clients retain 100% ownership of their repositories with zero proprietary vendor lock-in.',
    points: [
      'Public repositories & open source contributions',
      'Clean handoff documentation for your team',
      'Zero proprietary CMS or closed-source lock-in'
    ]
  }
]

const studioMilestones = [
  {
    year: '2022',
    phase: 'PHASE 01',
    title: 'The Inception & Lab Formation',
    desc: 'Founded in Yogyakarta as an independent engineering lab by senior developers who were tired of agency bureaucracy and sluggish, bloated websites.',
    achievement: 'First 10 bespoke web systems shipped.',
    image: 'https://framerusercontent.com/images/aHX2BnKMKr0LkJqGw1RcII9s5bQ.png?width=1376&height=768'
  },
  {
    year: '2023',
    phase: 'PHASE 02',
    title: 'Fullstack Systems & Mobile Expansion',
    desc: 'Expanded capabilities into cross-platform mobile apps (React Native/Expo), real-time SQLite syncing, and hardened API architectures.',
    achievement: 'Shipped flagship BioLearn mobile platform.',
    image: 'https://framerusercontent.com/images/2PmXnNCt00qT9vzYVb3QaUnf4zw.png?width=1376&height=768'
  },
  {
    year: '2024',
    phase: 'PHASE 03',
    title: 'Open Source Initiatives & Community Impact',
    desc: 'Launched community-driven open source systems including MasjidFlow, scaling to thousands of active users with robust offline capabilities.',
    achievement: 'MasjidFlow active deployments in 20+ communities.',
    image: 'https://framerusercontent.com/images/XjlU11jxUwW1F9YareI2KWN9h7U.png?width=1376&height=768'
  },
  {
    year: '2025–2026',
    phase: 'PHASE 04',
    title: 'The Architectural Blueprint Era',
    desc: 'Pioneered the Clonix blueprint design system, sub-100ms static pipelines, and Generative Engine Optimization (GEO) for global ambitious brands.',
    achievement: '50+ Shipped Systems · 100% Senior Pod Model.',
    image: 'https://framerusercontent.com/images/9zKvRtHkgdsk6GrAEumhiKXosI.png?width=1376&height=768'
  }
]

const agencyComparison = [
  {
    dimension: 'Team Composition',
    traditional: 'Senior pitch team handsoff to junior contractors',
    kairav: '100% Senior engineers writing every commit'
  },
  {
    dimension: 'Turnaround Time',
    traditional: '3 to 6 months weighed down by bureaucratic reviews',
    kairav: '2 to 4 weeks for brand systems; 4 to 8 for web apps'
  },
  {
    dimension: 'Technology Stack',
    traditional: 'Bloated WordPress, heavy Webflow, or brittle page-builders',
    kairav: 'Zero-bloat Nuxt, TypeScript, and modern edge runtimes'
  },
  {
    dimension: 'Client Communication',
    traditional: 'Indirect telephone games through junior account managers',
    kairav: 'Direct Slack channel and weekly async Loom walkthroughs'
  },
  {
    dimension: 'Code Ownership',
    traditional: 'Proprietary plugin ecosystems and host lock-in',
    kairav: '100% Clean GitHub repo ownership with full documentation'
  }
]

const aboutFaqs = [
  {
    q: 'What makes Kairav Studio different from typical digital agencies?',
    a: 'We are an engineering-led collective, not an account-management agency. You work directly with senior architects who write and review your code. We don\'t mark up junior developer hours, and we don\'t build on fragile, sluggish page builders. Every project is built for longevity and performance.'
  },
  {
    q: 'Where is Kairav Studio located, and how do you work with remote clients?',
    a: 'Our core team is based in Yogyakarta, Indonesia (UTC+7 / Western Indonesia Time). We are built from the ground up for asynchronous remote collaboration — working seamlessly with clients across Asia-Pacific (Singapore, Australia, Japan), EMEA, and North America using Slack, Linear, GitHub, and Loom.'
  },
  {
    q: 'What does \'Open Source Spirit\' mean for client work?',
    a: 'It means absolute transparency. We build with modern, open standards (Nuxt, TypeScript, Tailwind, Node.js) instead of proprietary black boxes. You own 100% of the repository, assets, and design tokens upon completion. Any developer on your team can easily read, modify, and deploy the code.'
  },
  {
    q: 'Do you offer post-launch support and long-term partnerships?',
    a: 'Yes. Every build includes a 30-day post-launch warranty period covering any bug fixes or adjustments. For ongoing feature development and performance monitoring, we offer flexible monthly engineering retainers.'
  },
  {
    q: 'How can I learn more about the engineers building the projects?',
    a: 'You can explore our dedicated Teams page, which showcases full profiles, technical specializations, GitHub repositories, and past project impact for each of our core leads.'
  }
]
</script>

<template>
  <main class="about-page-main">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. HERO BAND (Dark Blueprint Architecture)                             -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="about-hero-section" aria-label="About Kairav Studio Overview">
      <!-- Background Rotating Watermark -->
      <div class="hero-watermark" aria-hidden="true">
        <svg viewBox="0 0 100 100" fill="none" class="rotor-svg">
          <path
            d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.6142 50 100C50 72.6142 72.6142 50 100 50C72.6142 50 50 27.6142 50 0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div class="about-container">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <!-- Top Blueprint Telemetry Bar -->
        <div class="blueprint-meta-bar" aria-hidden="true">
          <div class="blueprint-meta-left">
            <span class="blueprint-mono">ABOUT US</span>
          </div>
          <div class="blueprint-meta-right">
            <span class="blueprint-mono">YOGYAKARTA, ID</span>
          </div>
        </div>

        <div class="band-row hero-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Studio Dossier
            </div>

            <div class="rail-live-badge">
              Design-Led Engineering
            </div>

            <!-- Rating Pill -->
            <div class="rating-badge">
              <div class="rating-star-box">
                <span class="star-icon">★</span>
                <span class="rating-val">4.9</span>
              </div>
              <span class="rating-sub">50+ Shipped Systems</span>
            </div>

            <div class="rail-spec-box">
              <span class="spec-label">STUDIO ETHOS</span>
              <span class="spec-value">Substance Over Hype</span>
              <span class="spec-detail">We reject disposable digital marketing fluff. We build durable, fast software.</span>
            </div>

            <div class="rail-spec-box">
              <span class="spec-label">HEADQUARTERS</span>
              <span class="spec-value">Yogyakarta, ID</span>
              <span class="spec-detail">Creative & engineering hub in Central Java, collaborating globally.</span>
            </div>
          </aside>

          <!-- Main Hero Stage -->
          <div class="band-main">
            <div class="hero-header-wrap">
              <span class="hero-eyebrow">THE KAIRAV MANIFESTO</span>
              <h1 class="hero-title">
                Design-Led Craft. <span class="hero-highlight">Engineered for Permanence.</span>
              </h1>
              <p class="hero-desc">
                Kairav Studio was founded to bridge the divide between high-end visual aesthetics and rock-solid technical execution. We build digital platforms that feel considered, load in milliseconds, and remain maintainable as organizations scale.
              </p>
            </div>

            <!-- Guarantees & Operating Commitments Strip -->
            <div class="hero-standards-strip">
              <div class="standard-chip">
                <span class="chip-val">Static-First Core</span>
                <span class="chip-sub">Zero-JS default hydration for instant page loads.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">Design System Rigor</span>
                <span class="chip-sub">Coherent tokens spanning web, brand, and mobile.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">SEO & GEO Ready</span>
                <span class="chip-sub">Structured for both Google search & AI engine retrieval.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">Direct Accountability</span>
                <span class="chip-sub">Direct access to senior leads with zero account layers.</span>
              </div>
            </div>

            <!-- Action buttons -->
            <div class="hero-action-row">
              <AppButton to="#philosophy" variant="lime">
                Explore Our Philosophy
              </AppButton>

              <AppButton :to="localePath('/works')" variant="outline" :show-arrow="false">
                <span>View Shipped Systems</span>
              </AppButton>
            </div>

            <!-- Architectural Studio Blueprint Media Frame -->
            <div class="about-hero-media-frame">
              <span class="frame-tag">STUDIO BLUEPRINT · ARCHITECTURAL CRAFT</span>
              <span class="frame-cross cross--tl" aria-hidden="true">+</span>
              <span class="frame-cross cross--tr" aria-hidden="true">+</span>
              <span class="frame-cross cross--bl" aria-hidden="true">+</span>
              <span class="frame-cross cross--br" aria-hidden="true">+</span>
              <img
                src="https://framerusercontent.com/images/1Kse6ZxZaIqYjLtJebeRYG2G8s.png?width=1376&height=768"
                alt="Kairav Studio architectural interface craftsmanship"
                class="about-hero-img"
                loading="eager"
                width="1376"
                height="768"
              />
              <div class="frame-caption">
                <div class="caption-left">
                  <span class="caption-id">SPEC · ZERO BLOAT · STATIC CORE</span>
                  <span class="caption-sep">·</span>
                  <span class="caption-status">BUILT IN YOGYAKARTA</span>
                </div>
                <div class="caption-right">
                  <span class="caption-tech">NUXT 4 · TYPESCRIPT · EDGE RUNTIME</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 2. STUDIO PHILOSOPHY & VALUES (Light Canvas #f8f5ec)                   -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="philosophy-section" id="philosophy" aria-label="Studio Philosophy and Values">
      <div class="about-container container-light">
        <!-- Top Corner Crosshairs -->
        <span class="grid-cross cross--tl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr cross-dark" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Core Values
            </div>

            <div class="rail-pill">
              Engineering Standards
            </div>

            <div class="about-meta-note">
              <span class="meta-label">DISCIPLINE</span>
              <span class="meta-val">03 Axioms</span>
              <span class="meta-desc">Core convictions that guide our architecture and team decisions.</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main main-light">
            <div class="matrix-header-wrap">
              <span class="matrix-eyebrow">01 · OPERATING PRINCIPLES</span>
              <h2 class="matrix-title">How We Think, Design, and Ship.</h2>
              <p class="matrix-desc">
                We believe the best digital work is born from restraint, deep technical grounding, and honest collaboration with our clients.
              </p>
            </div>

            <!-- 3 Values Grid -->
            <div class="values-cards-grid">
              <article v-for="val in studioValues" :key="val.num" class="value-card">
                <div class="value-top-row">
                  <span class="value-number">{{ val.num }}</span>
                  <span class="value-tag-pill">{{ val.tag }}</span>
                </div>

                <h3 class="value-card-title">{{ val.title }}</h3>
                <p class="value-card-desc">{{ val.desc }}</p>

                <div class="value-points-list">
                  <div v-for="pt in val.points" :key="pt" class="value-point-item">
                    <span class="point-bullet">›</span>
                    <span class="point-text">{{ pt }}</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--br cross-dark" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 3. FOUNDER & LEADERSHIP DOSSIER (Dark Canvas #07080b)                  -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="founder-section" aria-label="Founder and Leadership">
      <div class="about-container">
        <!-- Top Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Leadership
            </div>

            <div class="rail-live-badge">
              Founder Statement
            </div>

            <div class="rail-spec-box">
              <span class="spec-label">LEADERSHIP ROLE</span>
              <span class="spec-value">Inisiator & Lead</span>
              <span class="spec-detail">Guiding technical delivery, architectural standards, and studio culture.</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main">
            <div class="founder-dossier-card">
              <div class="founder-photo-frame">
                <img
                  src="https://github.com/ilhamkrnwan.png"
                  alt="Ilham Kurniawan - Founder & Lead Engineer at Kairav Studio"
                  class="founder-portrait"
                  width="220"
                  height="220"
                  loading="lazy"
                />
              </div>

              <div class="founder-content-block">
                <div class="founder-role-tag">
                  <span>STUDIO INISIATOR & SYSTEM ARCHITECT</span>
                </div>

                <h3 class="founder-full-name">Ilham Kurniawan</h3>

                <blockquote class="founder-statement">
                  “We started Kairav Studio because we were tired of seeing great brands settle for forgettable, sluggish websites built on bloated page builders. Every build we take on is a commitment to senior craft, speed, and lasting architectural value.”
                </blockquote>

                <p class="founder-bio-text">
                  Fullstack web and mobile developer who shapes product direction, visual systems, and technical delivery across the studio's projects. Specializing in zero-hydration static engines, modern edge deployments, and accessible design tokens.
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

                  <NuxtLink :to="localePath('/teams')" class="teams-page-btn">
                    <span>Meet Entire Core Roster ({{ contributors.length }} Leads)</span>
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4"/>
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 4. STUDIO EVOLUTION & TIMELINE (Light Canvas #f8f5ec)                  -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="timeline-section" aria-label="Studio Chronology and Milestones">
      <div class="about-container container-light">
        <!-- Top Corner Crosshairs -->
        <span class="grid-cross cross--tl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr cross-dark" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Chronology
            </div>

            <div class="rail-pill">
              2022 to 2026
            </div>

            <div class="about-meta-note">
              <span class="meta-label">MILESTONE VOLUME</span>
              <span class="meta-val">4 Key Eras</span>
              <span class="meta-desc">From independent research to full-lifecycle production delivery.</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main main-light">
            <div class="matrix-header-wrap">
              <span class="matrix-eyebrow">02 · STUDIO TRAJECTORY</span>
              <h2 class="matrix-title">From Independent Lab to Production Studio.</h2>
              <p class="matrix-desc">
                Our growth has been organic, code-driven, and focused on shipping resilient systems rather than chasing marketing headlines.
              </p>
            </div>

            <!-- 4-Stage Timeline Matrix -->
            <div class="milestones-matrix">
              <div v-for="m in studioMilestones" :key="m.year" class="milestone-card">
                <div class="milestone-head">
                  <span class="milestone-year">{{ m.year }}</span>
                  <span class="milestone-phase-badge">{{ m.phase }}</span>
                </div>

                <div class="milestone-media-frame">
                  <img
                    :src="m.image"
                    :alt="m.title"
                    class="milestone-media-img"
                    loading="lazy"
                    width="600"
                    height="340"
                  />
                  <div class="milestone-media-overlay" />
                  <span class="milestone-era-chip">{{ m.year }} ARCHIVE</span>
                </div>

                <h3 class="milestone-title">{{ m.title }}</h3>
                <p class="milestone-desc">{{ m.desc }}</p>

                <div class="milestone-achievement-pill">
                  <span class="achievement-icon">★</span>
                  <span class="achievement-text">{{ m.achievement }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--br cross-dark" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 5. COMPARISON MATRIX (Dark Obsidian Canvas #07080b)                    -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="comparison-section" aria-label="Why Choose Kairav Studio">
      <div class="about-container">
        <!-- Top Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Model Contrast
            </div>

            <div class="rail-live-badge">
              The Kairav Advantage
            </div>

            <div class="rail-spec-box">
              <span class="spec-label">EFFICIENCY RATIO</span>
              <span class="spec-value">3x Faster Delivery</span>
              <span class="spec-detail">Zero layers of account managers means rapid feedback loops and pure senior execution.</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main">
            <div class="comparison-header-wrap">
              <span class="comparison-eyebrow">03 · WHY AMBITIOUS TEAMS PARTNER WITH US</span>
              <h2 class="comparison-title">The Bloated Agency vs The Kairav Collective.</h2>
              <p class="comparison-desc">
                We engineered our studio structure to remove the friction points that plague traditional creative agencies.
              </p>
            </div>

            <!-- Comparison Table Grid -->
            <div class="comparison-grid">
              <div class="comparison-grid-header">
                <span class="col-head col-dim">DIMENSION</span>
                <span class="col-head col-agency">TRADITIONAL AGENCY</span>
                <span class="col-head col-kairav">KAIRAV STUDIO</span>
              </div>

              <div v-for="row in agencyComparison" :key="row.dimension" class="comparison-row">
                <div class="cell-dimension">
                  <span class="dim-tag">{{ row.dimension }}</span>
                </div>
                <div class="cell-agency">
                  <span class="sub-label">TRADITIONAL:</span>
                  <p class="agency-text">{{ row.traditional }}</p>
                </div>
                <div class="cell-kairav">
                  <span class="sub-label sub-label--lime">KAIRAV:</span>
                  <p class="kairav-text">{{ row.kairav }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 6. STUDIO DOSSIER FAQ ACCORDION (Light Canvas)                          -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <FaqAccordionSection
      tag="Studio FAQ"
      eyebrow="04 · CLARITY & PROTOCOL"
      title="Frequently Asked Questions About The Studio"
      description="Everything you need to know about our philosophy, intellectual property terms, and working together."
      cta-text="Book a Call"
      cta-href="/contact"
      :items="aboutFaqs"
    />
  </main>
</template>

<style scoped>
.about-page-main {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

/* ── 1. Hero Section ──────────────────────────────────────────────────────── */
.about-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .about-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.hero-watermark {
  position: absolute;
  top: 50%;
  right: -10%;
  transform: translateY(-50%);
  width: 60vw;
  max-width: 800px;
  height: 60vw;
  max-height: 800px;
  opacity: 0.035;
  pointer-events: none;
  z-index: 0;
  color: #ffffff;
}

.rotor-svg {
  width: 100%;
  height: 100%;
  animation: slowSpin 140s linear infinite;
}

@keyframes slowSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.about-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(7, 8, 11, 0.95);
  z-index: 1;
}

.container-light {
  border-color: rgba(7, 20, 21, 0.1);
  background: #f8f5ec;
}

/* Crosshairs */
.grid-cross {
  position: absolute;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.15rem;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
  pointer-events: none;
  user-select: none;
  z-index: 10;
}

.cross-dark {
  color: rgba(7, 20, 21, 0.35);
}

.cross--tl { top: -9px; left: -6px; }
.cross--tr { top: -9px; right: -6px; }
.cross--bl { bottom: -9px; left: -6px; }
.cross--br { bottom: -9px; right: -6px; }

/* Blueprint Meta Bar */
.blueprint-meta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
}

.blueprint-mono {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  color: rgba(248, 245, 236, 0.55);
}

/* Band Architecture */
.band-row {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 900px) {
  .band-row {
    grid-template-columns: 20% 80%;
  }
}

.band-rail {
  padding: 2.5rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 900px) {
  .band-rail {
    padding: 3rem 1.75rem;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    border-bottom: none;
  }
}

.rail-light {
  border-color: rgba(7, 20, 21, 0.1);
  background: rgba(7, 20, 21, 0.015);
}

.rail-tag {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #b6ff5c;
  text-transform: uppercase;
}

.rail-tag--dark {
  color: #4f7d18;
}

.rail-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  color: #f8f5ec;
  padding: 0.35rem 0.65rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  width: fit-content;
}

.rail-pill {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  color: #071415;
  padding: 0.35rem 0.65rem;
  border: 1px solid rgba(7, 20, 21, 0.15);
  border-radius: 999px;
  background: rgba(7, 20, 21, 0.04);
  width: fit-content;
}

.rating-badge {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.75rem;
  border-left: 2px solid #b6ff5c;
  background: rgba(182, 255, 92, 0.03);
}

.rating-star-box {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.star-icon { color: #b6ff5c; font-size: 0.85rem; }
.rating-val { font-family: var(--font-mono, "JetBrains Mono", monospace); font-weight: 700; font-size: 0.88rem; color: #f8f5ec; }
.rating-sub { font-size: 0.72rem; color: #94a3b8; }

.rail-spec-box, .about-meta-note {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.spec-label, .meta-label {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  color: #64748b;
  letter-spacing: 0.08em;
  font-weight: 700;
}

.spec-value, .meta-val {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 0.95rem;
  font-weight: 700;
  color: #f8f5ec;
}

.meta-val { color: #071415; }

.spec-detail, .meta-desc {
  font-size: 0.8rem;
  line-height: 1.45;
  color: #94a3b8;
}

.meta-desc { color: #556264; }

.band-main {
  display: flex;
  flex-direction: column;
  padding: 2.5rem 1.5rem;
  gap: 2.5rem;
}

@media (min-width: 768px) {
  .band-main {
    padding: 3.5rem 3rem;
  }
}

.main-light {
  color: #071415;
}

.hero-header-wrap, .matrix-header-wrap, .comparison-header-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 820px;
}

.hero-eyebrow, .matrix-eyebrow, .comparison-eyebrow {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #b6ff5c;
  text-transform: uppercase;
}

.matrix-eyebrow { color: #4f7d18; }

.hero-title, .matrix-title, .comparison-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2rem, 3.8vw, 3.5rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #f8f5ec;
  margin: 0;
}

.matrix-title { color: #071415; }

.hero-highlight { color: #b6ff5c; }

.hero-desc, .matrix-desc, .comparison-desc {
  font-size: 1.05rem;
  line-height: 1.65;
  color: #94a3b8;
  margin: 0;
}

.matrix-desc { color: #4a5658; }

.hero-standards-strip {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  padding: 1.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 640px) {
  .hero-standards-strip {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .hero-standards-strip {
    grid-template-columns: repeat(4, 1fr);
  }
}

.standard-chip {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.chip-val {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 0.95rem;
  font-weight: 700;
  color: #f8f5ec;
}

.chip-sub {
  font-size: 0.8rem;
  line-height: 1.4;
  color: #94a3b8;
}

.hero-action-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

/* Media Frame */
.about-hero-media-frame {
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 4px;
  overflow: hidden;
  background: #0b0f14;
}

.frame-tag {
  position: absolute;
  top: 1rem;
  left: 1rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #b6ff5c;
  background: rgba(7, 8, 11, 0.85);
  backdrop-filter: blur(8px);
  padding: 0.35rem 0.65rem;
  border-radius: 3px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  z-index: 10;
}

.frame-cross {
  position: absolute;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  z-index: 10;
}

.about-hero-img {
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
  padding: 0.75rem 1.25rem;
  background: rgba(7, 8, 11, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  color: #94a3b8;
}

/* Philosophy Section */
.philosophy-section, .timeline-section {
  position: relative;
  background-color: #f3f4ef;
  color: #071415;
  padding: 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .philosophy-section, .timeline-section {
    padding: 0 1.5rem;
  }
}

.values-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 900px) {
  .values-cards-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.value-card {
  padding: 2.25rem 1.75rem;
  border: 1px solid rgba(7, 20, 21, 0.1);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.value-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.value-number {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.25rem;
  font-weight: 700;
  color: #4f7d18;
}

.value-tag-pill {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #071415;
  padding: 0.2rem 0.5rem;
  background: rgba(7, 20, 21, 0.06);
  border-radius: 3px;
}

.value-card-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.value-card-desc {
  font-size: 0.92rem;
  line-height: 1.6;
  color: #556264;
  margin: 0;
  flex: 1;
}

.value-points-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-top: 1px solid rgba(7, 20, 21, 0.08);
  padding-top: 1rem;
}

.value-point-item {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #071415;
}

.point-bullet { color: #4f7d18; font-weight: bold; }

/* Founder Section */
.founder-section, .comparison-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .founder-section, .comparison-section {
    padding: 0 1.5rem;
  }
}

.founder-dossier-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
}

@media (min-width: 768px) {
  .founder-dossier-card {
    grid-template-columns: 220px 1fr;
    gap: 3.5rem;
  }
}

.founder-portrait {
  width: 100%;
  max-width: 220px;
  height: auto;
  aspect-ratio: 1 / 1;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  object-fit: cover;
}

.founder-content-block {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.founder-role-tag {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.7rem;
  font-weight: 700;
  color: #b6ff5c;
  letter-spacing: 0.12em;
}

.founder-full-name {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 2rem;
  font-weight: 700;
  color: #f8f5ec;
  margin: 0;
}

.founder-statement {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.15rem;
  line-height: 1.6;
  font-style: italic;
  color: #f8f5ec;
  border-left: 2px solid #b6ff5c;
  padding-left: 1.25rem;
  margin: 0.5rem 0;
}

.founder-bio-text {
  font-size: 0.95rem;
  line-height: 1.65;
  color: #94a3b8;
  margin: 0;
}

.founder-meta-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  align-items: center;
  margin-top: 0.75rem;
}

.founder-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.8rem;
  color: #cbd5e1;
  text-decoration: none;
  transition: color 0.2s ease;
}

.founder-link:hover { color: #b6ff5c; }

.teams-page-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.8rem;
  font-weight: 700;
  color: #b6ff5c;
  text-decoration: none;
}

.teams-page-btn:hover { color: #d4ff99; }

/* Timeline Section */
.milestones-matrix {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .milestones-matrix {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .milestones-matrix {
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
}

.milestone-media-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid rgba(7, 20, 21, 0.1);
}

.milestone-media-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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
  color: #556264;
  margin: 0;
  flex: 1;
}

.milestone-achievement-pill {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #4f7d18;
  padding: 0.4rem 0.6rem;
  background: rgba(79, 125, 24, 0.06);
  border-radius: 3px;
}

/* Comparison Section */
.comparison-grid {
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  overflow: hidden;
}

.comparison-grid-header {
  display: none;
  grid-template-columns: 1.5fr 2fr 2fr;
  padding: 1rem 1.5rem;
  background: rgba(255, 255, 255, 0.02);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  color: #64748b;
  letter-spacing: 0.08em;
}

@media (min-width: 768px) {
  .comparison-grid-header {
    display: grid;
  }
}

.comparison-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 768px) {
  .comparison-row {
    grid-template-columns: 1.5fr 2fr 2fr;
    gap: 1.5rem;
    align-items: center;
  }
}

.comparison-row:last-child { border-bottom: none; }

.dim-tag {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 0.95rem;
  font-weight: 700;
  color: #f8f5ec;
}

.sub-label {
  display: block;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  color: #64748b;
  margin-bottom: 0.25rem;
}

@media (min-width: 768px) {
  .sub-label { display: none; }
}

.sub-label--lime { color: #b6ff5c; }

.agency-text {
  font-size: 0.88rem;
  line-height: 1.5;
  color: #94a3b8;
  margin: 0;
}

.kairav-text {
  font-size: 0.88rem;
  line-height: 1.5;
  color: #f8f5ec;
  font-weight: 600;
  margin: 0;
}
</style>
