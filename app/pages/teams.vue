<script setup lang="ts">
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'
import { contributors } from '~/data/contributors'

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'Engineering Collective & Specialist Pods',
  description: 'Meet the core team and engineering collective behind Kairav Studio — senior engineers building high-velocity web platforms, mobile systems, and secure APIs in Yogyakarta.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

// Enhanced member metrics & highlights for the architectural cards
const memberHighlights: Record<string, { badge: string; metrics: string[]; quote: string; location: string }> = {
  ilhamkrnwan: {
    badge: 'SYSTEM ARCHITECT & LEAD',
    metrics: ['50+ Systems Shipped', 'Fullstack & Systems Lead', '8+ Years Engineering'],
    quote: 'Building resilient web systems where high visual craft meets zero-bloat static architecture.',
    location: 'Yogyakarta (UTC+7)'
  },
  'Reyyy-05': {
    badge: 'MOBILE & CLIENT SYSTEMS',
    metrics: ['BioLearn & MasjidFlow', 'React Native / Mobile Lead', 'Cross-Platform Core'],
    quote: 'Crafting fluid, offline-first mobile apps that feel tactile, responsive, and durable in the field.',
    location: 'Yogyakarta (UTC+7)'
  },
  fantzyyy: {
    badge: 'SECURITY & API HARDENING',
    metrics: ['CTF Offensive Security', 'Zero-Trust Backend', 'API Hardening Lead'],
    quote: 'Hardening APIs, reviewing architecture for zero-day vulnerabilities, and scaling clean serverless logic.',
    location: 'Yogyakarta (UTC+7)'
  }
}

// Extended specialist network capabilities
const specialistPods = [
  {
    code: 'POD-01',
    discipline: 'Brand & Technical Copywriting',
    leadTime: 'On-Demand per Sprint',
    desc: 'Positioning architecture, conversion-focused product storytelling, technical developer documentation, and microcopy that converts.',
    skills: ['Product Positioning', 'Tone of Voice', 'Technical Writing', 'Conversion UX']
  },
  {
    code: 'POD-02',
    discipline: '3D WebGL & Motion Physics',
    leadTime: 'On-Demand per Sprint',
    desc: 'Interactive Three.js canvas experiences, GLSL custom shaders, and GSAP layout physics that give digital platforms signature brand identities.',
    skills: ['Three.js', 'GLSL Shaders', 'GSAP Physics', 'Canvas Animation']
  },
  {
    code: 'POD-03',
    discipline: 'Data Ops & Machine Intelligence',
    leadTime: 'On-Demand per Sprint',
    desc: 'Vector embeddings, prompt caching pipelines, fine-tuned retrieval systems, and BigQuery data transformations that automate core workflows.',
    skills: ['Vector DBs', 'Prompt Caching', 'PostgreSQL / Supabase', 'BigQuery SQL']
  },
  {
    code: 'POD-04',
    discipline: 'Cloud Infrastructure & DevOps',
    leadTime: 'On-Demand per Sprint',
    desc: 'Cloudflare Workers edge setups, Docker container orchestration, automated GitHub Actions CI/CD pipelines, and zero-downtime database migrations.',
    skills: ['Cloudflare Edge', 'Docker / Podman', 'GitHub Actions CI', 'Zero-Downtime Deploy']
  }
]

// Operating Axioms & Culture
const operatingAxioms = [
  {
    num: '01',
    tag: 'Autonomy',
    title: 'High Autonomy, Zero Bureaucracy',
    desc: 'We ship at exceptional velocity because every lead has direct architectural agency. No five-layer approval chains or political account hierarchies.'
  },
  {
    num: '02',
    tag: 'Reality',
    title: 'Code Is The Ground Truth',
    desc: 'Figma files and slide decks are hypotheses. Responsive, accessible, sub-100ms code running in a browser is reality. We validate in production early.'
  },
  {
    num: '03',
    tag: 'Integrity',
    title: 'Open Source Mindset',
    desc: 'We contribute to public repositories, publish reusable web utilities, and build systems with clean boundaries that any future developer can inspect.'
  },
  {
    num: '04',
    tag: 'Velocity',
    title: 'Relentless Respect For Speed',
    desc: 'Speed is a core feature. We optimize Core Web Vitals to 100/100, eliminate unused runtime dependencies, and respect both user bandwidth and battery.'
  }
]

// Team Collaboration FAQ
const teamFaqs = [
  {
    q: 'How do we interact with the team during an active project?',
    a: 'You communicate directly with the engineers building your system. We set up a shared Slack or Discord channel, provide weekly async video walkthroughs (Loom) with preview deployment links, and maintain transparent task boards in Linear or GitHub. No intermediary account managers.'
  },
  {
    q: 'Can Kairav Studio embed directly into our existing engineering squad?',
    a: 'Yes. We frequently operate as a specialized strike team — embedding alongside your internal tech leads for frontend migrations, design system rollouts, mobile app development, or security hardening sprints, opening PRs directly into your repositories.'
  },
  {
    q: 'What time zone does the team operate in?',
    a: 'Our core leads are based in Yogyakarta, Indonesia (UTC+7 / Western Indonesia Time). We offer deep working hours overlap with Singapore/APAC (UTC+8), Australia (AEST), EMEA morning hours, and async workflows structured for North American teams.'
  },
  {
    q: 'How are responsibilities divided across the core roster?',
    a: 'Ilham leads overall technical architecture, design systems, and web performance. Reyhan directs mobile applications, offline-first client data, and interactive frontend modules. Moriarty oversees backend APIs, security posture, zero-trust audits, and database schemas.'
  },
  {
    q: 'Can we talk with the technical leads before signing a contract?',
    a: 'Yes, absolutely. Discovery and scoping sessions are conducted directly by the lead engineers who will write the code — giving you honest feasibility assessments, realistic timelines, and clear architectural recommendations from day one.'
  }
]
</script>

<template>
  <main class="teams-page-main">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. HERO BAND (Dark Blueprint Architecture #07080b)                      -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="teams-hero-section" aria-label="Team Overview">
      <!-- Background Rotating Watermark -->
      <div class="hero-watermark" aria-hidden="true">
        <svg viewBox="0 0 100 100" fill="none" class="rotor-svg">
          <path
            d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.6142 50 100C50 72.6142 72.6142 50 100 50C72.6142 50 50 27.6142 50 0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div class="teams-container">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <!-- Top Blueprint Telemetry Bar -->
        <div class="blueprint-meta-bar" aria-hidden="true">
          <div class="blueprint-meta-left">
            <span class="blueprint-mono">THE TEAM</span>
          </div>
          <div class="blueprint-meta-right">
            <span class="blueprint-mono">YOGYAKARTA, ID</span>
          </div>
        </div>

        <div class="band-row hero-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Collective
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              100% Engineer Led
            </div>

            <div class="roster-meta-card">
              <span class="meta-label">STUDIO ROSTER</span>
              <span class="meta-val">{{ contributors.length }} Core Leads</span>
              <span class="meta-desc">+ 4 Specialist Pods on standby per sprint.</span>
            </div>

            <div class="rating-badge">
              <div class="rating-star-box">
                <span class="star-icon">★</span>
                <span class="rating-val">50+</span>
              </div>
              <span class="rating-sub">Shipped Systems & Apps</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main hero-main">
            <div class="hero-header-wrap">
              <span class="hero-eyebrow">ENGINEERING COLLECTIVE · ZERO ACCOUNT LAYERS</span>
              <h1 class="hero-title">Senior Architects, Zero Agency Fluff.</h1>
              <p class="hero-desc">
                We are a lean collective of software architects, systems engineers, and interface designers based in Yogyakarta. We work without account managers or junior delegation — every line of code is owned and shipped directly by proven specialists.
              </p>
            </div>

            <!-- Operating Commitments Strip -->
            <div class="hero-standards-strip">
              <div class="standard-chip">
                <span class="chip-val">100% Senior Craft</span>
                <span class="chip-sub">Zero delegation to junior contractors.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">Direct Slack Sync</span>
                <span class="chip-sub">Talk directly with the engineers building your code.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">Weekly Loom Demos</span>
                <span class="chip-sub">Interactive video walkthroughs on private staging PRs.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">Open Source Proven</span>
                <span class="chip-sub">Public repositories, transparent notes, vetted code.</span>
              </div>
            </div>

            <!-- Action buttons -->
            <div class="hero-action-row">
              <AppButton href="#core-roster" variant="lime" size="lg">
                Meet the Roster
              </AppButton>
              <AppButton to="/contact" variant="outline" size="lg">
                Start a Project with Us
              </AppButton>
            </div>

            <!-- Studio Engineering Collective Workspace Frame -->
            <div class="teams-hero-media-frame">
              <span class="frame-tag">ENGINEERING LAB · YOGYAKARTA</span>
              <span class="frame-cross cross--tl" aria-hidden="true">+</span>
              <span class="frame-cross cross--tr" aria-hidden="true">+</span>
              <span class="frame-cross cross--bl" aria-hidden="true">+</span>
              <span class="frame-cross cross--br" aria-hidden="true">+</span>
              <img
                src="https://framerusercontent.com/images/Yq4KEmqOVkZqrGpcssu03px94.png?width=1376&height=768"
                alt="Kairav Studio engineering and architecture workshop"
                class="teams-hero-img"
                loading="eager"
                width="1376"
                height="768"
              />
              <div class="frame-caption">
                <div class="caption-left">
                  <span class="caption-id">STUDIO CORE LAB · LAT 7.82° S · LON 110.37° E</span>
                  <span class="caption-sep">·</span>
                  <span class="caption-status">DIRECT SENIOR INVOLVEMENT</span>
                </div>
                <div class="caption-right">
                  <span class="caption-tech">FULLSTACK · CLOUD · MOBILE · UI CRAFT</span>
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

    <!-- Hairline Divider -->
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 2. CORE ROSTER MATRIX (Light Canvas #f8f5ec)                            -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="roster-matrix-section" id="core-roster" aria-label="Core Team Roster">
      <div class="teams-container container-light">
        <!-- Top Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Core Leads
            </div>

            <div class="rail-pill">
              Direct Accountability
            </div>

            <div class="roster-meta-note">
              <span class="meta-label">ROSTER VOLUME</span>
              <span class="meta-val">{{ contributors.length }} Core Partners</span>
              <span class="meta-desc">Each lead manages architecture, code review, and delivery directly.</span>
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main main-light">
            <div class="matrix-header-wrap">
              <span class="matrix-eyebrow">01 · CORE ARCHITECTURAL LEADS</span>
              <h2 class="matrix-title">The Engineers Behind the Code.</h2>
              <p class="matrix-desc">
                When you partner with Kairav Studio, these are the senior practitioners writing your code, designing your interfaces, and hardening your architecture.
              </p>
            </div>

            <!-- Core Roster Grid -->
            <div class="roster-cards-grid">
              <article
                v-for="member in contributors"
                :key="member.handle || member.name"
                class="member-arch-card"
              >
                <div class="member-card-header">
                  <div class="member-avatar-wrap">
                    <img
                      :src="member.avatar"
                      :alt="`${member.name} - ${member.role}`"
                      class="member-avatar"
                      width="88"
                      height="88"
                      loading="lazy"
                    />
                    <span class="avatar-status-dot" title="Active on core production sprints"></span>
                  </div>

                  <div class="member-meta-primary">
                    <span class="member-badge-pill">
                      {{ (member.handle && memberHighlights[member.handle]?.badge) || 'CORE CONTRIBUTOR' }}
                    </span>
                    <h3 class="member-name">{{ member.name }}</h3>
                    <p class="member-role">{{ member.role }}</p>
                  </div>
                </div>

                <p class="member-bio">{{ member.bio }}</p>

                <!-- Architectural highlights -->
                <div v-if="member.handle && memberHighlights[member.handle]" class="member-highlights-block">
                  <span class="highlights-label">PRODUCTION SPECIALIZATION</span>
                  <div class="highlights-tags-row">
                    <span
                      v-for="met in memberHighlights[member.handle]?.metrics"
                      :key="met"
                      class="highlight-tag"
                    >
                      {{ met }}
                    </span>
                  </div>

                  <blockquote class="member-quote">
                    "{{ memberHighlights[member.handle]?.quote }}"
                  </blockquote>

                  <div class="member-location-bar">
                    <span class="loc-pin">📍</span>
                    <span class="loc-text">{{ memberHighlights[member.handle]?.location }}</span>
                  </div>
                </div>

                <!-- Action links -->
                <div class="member-links-bar">
                  <AppButton
                    :href="member.githubUrl"
                    variant="outline"
                    size="sm"
                    target="_blank"
                    :aria-label="`View ${member.name} on GitHub`"
                  >
                    GitHub Profile
                  </AppButton>

                  <AppButton
                    v-if="member.portfolioUrl"
                    :href="member.portfolioUrl"
                    variant="ghost"
                    size="sm"
                    target="_blank"
                    :aria-label="`Visit ${member.name}'s portfolio`"
                  >
                    Portfolio
                  </AppButton>
                </div>
              </article>
            </div>

            <!-- Editorial Collaboration Note -->
            <div class="team-editorial-banner">
              <div class="editorial-left">
                <span class="editorial-badge">SQUAD ARCHITECTURE</span>
                <h4 class="editorial-title">Agile Core, Senior On-Demand Scaling.</h4>
                <p class="editorial-desc">
                  We collaborate with an established network of vetted visual designers, motion specialists, and infrastructure engineers per project. Clients get direct senior leadership with zero agency overhead.
                </p>
              </div>
              <div class="editorial-action">
                <AppButton to="/contact" variant="lime" size="md">
                  Inquire About Team Fit
                </AppButton>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 3. EXTENDED SPECIALIST NETWORK PODS                                     -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="specialists-section" aria-label="Specialist Network">
      <div class="teams-container container-light">
        <!-- Top Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Specialist Squad
            </div>

            <div class="rail-pill">
              On-Demand Network
            </div>

            <div class="roster-meta-note">
              <span class="meta-label">EXPANSION MODEL</span>
              <span class="meta-val">4 Specialist Pods</span>
              <span class="meta-desc">Deep domain capability activated when project complexity requires it.</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main main-light">
            <div class="matrix-header-wrap">
              <span class="matrix-eyebrow">02 · EXTENDED DOMAIN EXPERTISE</span>
              <h2 class="matrix-title">Specialist Network Pods.</h2>
              <p class="matrix-desc">
                For complex engagements requiring bespoke motion design, deep LLM pipelines, or enterprise security penetration tests, we assemble vetted domain specialists who integrate directly into our workflow.
              </p>
            </div>

            <div class="specialist-pods-grid">
              <div v-for="pod in specialistPods" :key="pod.code" class="pod-card">
                <div class="pod-head">
                  <span class="pod-code">{{ pod.code }}</span>
                  <span class="pod-lead-time">{{ pod.leadTime }}</span>
                </div>
                <h3 class="pod-discipline">{{ pod.discipline }}</h3>
                <p class="pod-desc">{{ pod.desc }}</p>
                <div class="pod-skills-row">
                  <span v-for="sk in pod.skills" :key="sk" class="pod-skill-pill">
                    {{ sk }}
                  </span>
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

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 4. STUDIO CULTURE & OPERATING AXIOMS (Dark Obsidian Band)               -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="axioms-section" aria-label="Studio Operating Axioms">
      <div class="teams-container">
        <!-- Top Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Studio Axioms
            </div>
            <div class="rail-live-badge">
              Engineering Culture
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main">
            <div class="matrix-header-wrap">
              <span class="hero-eyebrow">03 · HOW WE THINK & OPERATE</span>
              <h2 class="matrix-title text-[#f8f5ec]">Non-Negotiable Operating Principles.</h2>
              <p class="matrix-desc text-white/70">
                These principles protect our velocity, prevent technical debt, and ensure our clients receive production systems of genuine integrity.
              </p>
            </div>

            <div class="axioms-grid">
              <div v-for="ax in operatingAxioms" :key="ax.num" class="axiom-card">
                <div class="axiom-head">
                  <span class="axiom-num">{{ ax.num }}</span>
                  <span class="axiom-tag">{{ ax.tag }}</span>
                </div>
                <h3 class="axiom-title">{{ ax.title }}</h3>
                <p class="axiom-desc">{{ ax.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 5. TEAM COLLABORATION FAQ                                               -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <FaqAccordionSection
      tag="Collaboration FAQ"
      eyebrow="04 · TRANSPARENT ANSWERS"
      title="Frequently Asked Questions About Our Team"
      description="Everything you need to know about team communication, project cadence, and embedding with our leads."
      ctaText="Talk with Our Leads"
      ctaHref="/contact"
      :items="teamFaqs"
    />
  </main>
</template>

<style scoped>
.teams-page-main {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

/* ── 1. Hero Section ──────────────────────────────────────────────────────── */
.teams-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .teams-hero-section {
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

.teams-container {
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
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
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

.blueprint-meta-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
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
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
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
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  letter-spacing: 0.06em;
  width: fit-content;
}

.roster-meta-card {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.meta-label {
  font-size: 0.65rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.08em;
}

.meta-val {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.1rem;
  font-weight: 700;
  color: #f8f5ec;
}

.meta-desc {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
  line-height: 1.4;
}

.rating-badge {
  padding: 0.85rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 4px;
}

.rating-star-box {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.star-icon {
  color: #b6ff5c;
  font-size: 0.9rem;
}

.rating-val {
  font-weight: 700;
  font-family: var(--font-heading, sans-serif);
  font-size: 1.1rem;
}

.rating-sub {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.5);
}

.band-main {
  padding: 2.25rem 1.5rem;
}

@media (min-width: 640px) {
  .band-main {
    padding: 3rem 2.5rem;
  }
}

.hero-header-wrap {
  max-width: 860px;
}

.hero-eyebrow {
  display: block;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #b6ff5c;
  margin-bottom: 1rem;
}

.hero-title {
  font-family: var(--font-heading, 'Space Grotesk', sans-serif);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 1.5rem;
}

.hero-desc {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 2rem;
}

.hero-standards-strip {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.standard-chip {
  padding: 0.85rem 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
}

.chip-val {
  display: block;
  font-family: var(--font-heading, sans-serif);
  font-size: 0.95rem;
  font-weight: 700;
  color: #b6ff5c;
  margin-bottom: 0.25rem;
}

.chip-sub {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
}

.hero-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
}

.teams-hero-media-frame {
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #000000;
  overflow: hidden;
}

.frame-tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: rgba(7, 8, 11, 0.85);
  color: #b6ff5c;
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  padding: 0.25rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 5;
}

.frame-cross {
  position: absolute;
  font-family: var(--font-mono, monospace);
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.4);
  pointer-events: none;
  z-index: 5;
}

.frame-cross.cross--tl { top: -0.45rem; left: -0.35rem; }
.frame-cross.cross--tr { top: -0.45rem; right: -0.35rem; }
.frame-cross.cross--bl { bottom: -0.45rem; left: -0.35rem; }
.frame-cross.cross--br { bottom: -0.45rem; right: -0.35rem; }

.teams-hero-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  filter: contrast(1.05) brightness(0.9);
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

.caption-left {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.caption-status {
  color: #b6ff5c;
}

/* ── 2. Core Roster Matrix ────────────────────────────────────────────────── */
.roster-matrix-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .roster-matrix-section {
    padding: 0 1.5rem;
  }
}

.rail-pill {
  font-size: 0.75rem;
  font-family: var(--font-mono, monospace);
  color: rgba(7, 8, 11, 0.5);
}

.roster-meta-note {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.roster-meta-note .meta-label {
  color: rgba(7, 8, 11, 0.45);
}

.roster-meta-note .meta-val {
  color: #07080b;
}

.roster-meta-note .meta-desc {
  color: rgba(7, 8, 11, 0.65);
}

.matrix-header-wrap {
  margin-bottom: 2.5rem;
}

.matrix-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #16a34a;
  margin-bottom: 0.75rem;
}

.matrix-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.matrix-desc {
  font-size: 1rem;
  color: rgba(7, 8, 11, 0.7);
  max-width: 720px;
}

.roster-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

@media (min-width: 768px) {
  .roster-cards-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.member-arch-card {
  padding: 1.75rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.member-card-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.member-avatar-wrap {
  position: relative;
  flex-shrink: 0;
}

.member-avatar {
  border-radius: 6px;
  border: 1px solid rgba(7, 8, 11, 0.1);
  object-fit: cover;
}

.avatar-status-dot {
  position: absolute;
  bottom: -3px;
  right: -3px;
  width: 10px;
  height: 10px;
  background: #16a34a;
  border: 2px solid #ffffff;
  border-radius: 9999px;
}

.member-meta-primary {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.member-badge-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  color: #16a34a;
  font-weight: 700;
}

.member-name {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #07080b;
}

.member-role {
  font-size: 0.8rem;
  color: rgba(7, 8, 11, 0.6);
  font-weight: 500;
}

.member-bio {
  font-size: 0.85rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.75);
  margin-bottom: 1.25rem;
}

.member-highlights-block {
  padding: 1rem;
  background: #f8f5ec;
  border: 1px solid rgba(7, 8, 11, 0.08);
  border-radius: 4px;
  margin-bottom: 1.5rem;
}

.highlights-label {
  display: block;
  font-size: 0.62rem;
  font-family: var(--font-mono, monospace);
  letter-spacing: 0.08em;
  color: rgba(7, 8, 11, 0.5);
  margin-bottom: 0.5rem;
}

.highlights-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.highlight-tag {
  font-size: 0.7rem;
  font-family: var(--font-mono, monospace);
  padding: 0.2rem 0.45rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 3px;
  color: #07080b;
}

.member-quote {
  font-size: 0.8rem;
  font-style: italic;
  line-height: 1.45;
  color: rgba(7, 8, 11, 0.7);
  border-left: 2px solid #16a34a;
  padding-left: 0.65rem;
  margin: 0 0 0.75rem 0;
}

.member-location-bar {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-family: var(--font-mono, monospace);
  color: rgba(7, 8, 11, 0.55);
}

.member-links-bar {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.team-editorial-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 2rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 6px;
}

.editorial-left {
  max-width: 680px;
}

.editorial-badge {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  color: #16a34a;
  font-weight: 700;
  display: block;
  margin-bottom: 0.35rem;
}

.editorial-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.5rem;
}

.editorial-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.7);
}

/* ── 3. Specialist Squad Section ──────────────────────────────────────────── */
.specialists-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .specialists-section {
    padding: 0 1.5rem;
  }
}

.specialist-pods-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .specialist-pods-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.pod-card {
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 4px;
}

.pod-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.pod-code {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  color: #16a34a;
}

.pod-lead-time {
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  color: rgba(7, 8, 11, 0.45);
}

.pod-discipline {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.5rem;
}

.pod-desc {
  font-size: 0.85rem;
  line-height: 1.5;
  color: rgba(7, 8, 11, 0.7);
  margin-bottom: 1rem;
}

.pod-skills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.pod-skill-pill {
  font-size: 0.72rem;
  font-family: var(--font-mono, monospace);
  padding: 0.2rem 0.5rem;
  background: #f4f4f5;
  border-radius: 3px;
  color: rgba(7, 8, 11, 0.8);
}

/* ── 4. Axioms Section (Dark Canvas) ──────────────────────────────────────── */
.axioms-section {
  padding: 0 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .axioms-section {
    padding: 0 1.5rem;
  }
}

.axioms-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .axioms-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.axiom-card {
  padding: 1.75rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
}

.axiom-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.axiom-num {
  font-family: var(--font-mono, monospace);
  font-size: 1.25rem;
  font-weight: 800;
  color: #b6ff5c;
}

.axiom-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 3px;
  color: rgba(255, 255, 255, 0.7);
}

.axiom-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.2rem;
  font-weight: 700;
  color: #f8f5ec;
  margin-bottom: 0.5rem;
}

.axiom-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.65);
}
</style>
