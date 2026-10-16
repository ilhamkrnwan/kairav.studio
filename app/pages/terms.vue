<script setup lang="ts">
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'Terms of Service & Engagement Framework',
  description: 'Kairav Studio terms of service, engagement models, 100% IP ownership transfer, and mutual operating standards for client partnerships.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

const sections = [
  {
    num: 'SECTION 01',
    title: 'Scope of Digital Services & SOW Clarity',
    body: 'All commercial engagements are executed against a formal Statement of Work (SOW) or engineering proposal outlining technical architecture, functional specifications, delivery milestones, and quality gates. Unilateral verbal agreements do not constitute binding amendments; scope changes must be documented via written technical change requests.'
  },
  {
    num: 'SECTION 02',
    title: '100% Intellectual Property & Code Ownership',
    body: 'Kairav Studio operates on a strict zero-vendor-lock-in philosophy. Upon full payment of milestone fees, 100% of bespoke source code, application architectures, database schemas, and visual assets are transferred unconditionally to the client. Kairav Studio retains no proprietary restrictive licenses over your custom product code.'
  },
  {
    num: 'SECTION 03',
    title: 'Milestone Acceptance & Review Protocols',
    body: 'Deliverables are continuously deployed to staging environments for verification against the agreed specification. Clients have a standard review window of 10 business days per milestone to test functional behavior. Any valid architectural discrepancy or bug discovered within this window is remediated immediately without additional billing.'
  },
  {
    num: 'SECTION 04',
    title: 'Billing Structure & Payment Schedules',
    body: 'Fixed-scope projects operate on milestone tranches (typically a 50% architecture deposit, followed by milestone progress payments and final acceptance sign-off). Retainer and sprint engineering engagements are billed on net-14 terms. Late payments exceeding 30 calendar days may pause staging deployments until settled.'
  },
  {
    num: 'SECTION 05',
    title: 'Confidentiality & Mutual Non-Disclosure',
    body: 'We treat all proprietary product concepts, user data, server credentials, and trade secrets with utmost confidentiality. Mutual Non-Disclosure Agreements (NDAs) signed prior to discovery are strictly upheld across all engineering pods, external contractors, and infrastructure setups.'
  },
  {
    num: 'SECTION 06',
    title: 'Limitation of Liability & Governing Jurisdiction',
    body: "In no event shall either party be liable for consequential, indirect, or punitive damages. Kairav Studio's aggregate commercial liability under any engagement shall not exceed the total fees paid under the applicable SOW. These terms are governed by the commercial laws of the Republic of Indonesia with arbitration seated in Yogyakarta."
  }
]
</script>

<template>
  <main class="legal-page">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. DARK BLUEPRINT HERO (#07080b)                                        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="legal-hero-section" aria-label="Terms of Service Header">
      <div class="legal-container">
        <!-- Top Telemetry Header Bar -->
        <div class="legal-telemetry-bar">
          <div class="telemetry-left">
            <span class="telemetry-text">TERMS & CONDITIONS</span>
          </div>
          <div class="telemetry-right">
            <span class="telemetry-text">LAST UPDATED: 2026-10-10</span>
            <span class="telemetry-sep">·</span>
            <span class="telemetry-text">YOGYAKARTA, ID</span>
          </div>
          <span class="grid-cross cross--tl" aria-hidden="true">+</span>
          <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        </div>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Legal Dossier
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Client Protection
            </div>

            <div class="dossier-card">
              <span class="dossier-label">INTELLECTUAL PROPERTY</span>
              <span class="dossier-val font-accent text-[#b6ff5c]">100% Client Ownership</span>
              <span class="dossier-desc">Full bespoke source code, design assets, and production repos transfer upon settlement.</span>
            </div>

            <div class="dossier-card">
              <span class="dossier-label">JURISDICTION</span>
              <span class="dossier-val">Republic of Indonesia</span>
              <span class="dossier-desc">Commercial contract compliance with bilateral arbitration in Yogyakarta.</span>
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="legal-meta-top">
              <nav class="legal-breadcrumbs" aria-label="Breadcrumbs">
                <NuxtLink to="/">Studio</NuxtLink>
                <span class="crumb-sep">/</span>
                <span class="crumb-current">Terms of Service</span>
              </nav>

              <span class="legal-badge-pill">
                CLIENT ENGAGEMENT
              </span>
            </div>

            <h1 class="legal-hero-title">
              Terms of Service & <span class="title-highlight">Engagement Standards.</span>
            </h1>

            <p class="legal-hero-summary">
              Clear rules of collaboration, mutual warranties, zero vendor lock-in, and 100% IP ownership guarantees for all client software projects.
            </p>

            <div class="legal-action-row">
              <AppButton to="/contact" variant="lime" size="md">
                Initiate Project Intake
              </AppButton>
              <AppButton to="/" variant="ghost" size="md">
                ← Return to Studio Home
              </AppButton>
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
    <!-- 2. POLICY SECTIONS (Light Canvas #f8f5ec)                               -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="policy-section" aria-label="Policy Articles">
      <div class="legal-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Provisions
            </div>
            <div class="rail-pill">
              {{ sections.length }} Core Articles
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main main-light">
            <div class="section-header-wrap">
              <span class="section-eyebrow">01 · COMMERCIAL FRAMEWORK</span>
              <h2 class="section-title">Operating Terms & Client Protections.</h2>
              <p class="section-desc">
                Clear boundaries, explicit expectations, zero hidden clauses. Designed to safeguard both parties from initial discovery to production handover.
              </p>
            </div>

            <div class="articles-flow">
              <article v-for="sec in sections" :key="sec.num" class="article-box">
                <div class="article-box__head">
                  <span class="article-num">{{ sec.num }}</span>
                </div>
                <h3 class="article-title">{{ sec.title }}</h3>
                <p class="article-body">{{ sec.body }}</p>
              </article>
            </div>

            <div class="legal-bottom-nav">
              <NuxtLink to="/privacy-policy" class="legal-sub-link">
                <span>Review Privacy Policy</span>
                <span aria-hidden="true">→</span>
              </NuxtLink>
              <NuxtLink to="/security-sla" class="legal-sub-link">
                <span>View Security & SLA Policy</span>
                <span aria-hidden="true">→</span>
              </NuxtLink>
            </div>
          </div>
        </div>

        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />
  </main>
</template>

<style scoped>
.legal-page {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

.legal-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .legal-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.legal-container {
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

.legal-telemetry-bar {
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

.rail-pill {
  font-size: 0.75rem;
  font-family: var(--font-mono, monospace);
  color: rgba(7, 8, 11, 0.5);
}

.dossier-card {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.dossier-label {
  font-size: 0.62rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.08em;
}

.dossier-val {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: #f8f5ec;
}

.dossier-desc {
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

.legal-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.legal-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
}

.legal-breadcrumbs a {
  color: #b6ff5c;
}

.legal-badge-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.1);
  border: 1px solid rgba(182, 255, 92, 0.3);
  color: #b6ff5c;
  letter-spacing: 0.08em;
}

.legal-hero-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.title-highlight {
  color: #b6ff5c;
}

.legal-hero-summary {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 2rem;
  max-width: 860px;
}

.legal-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

/* ── 2. Policy Section (Light Canvas) ─────────────────────────────────────── */
.policy-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .policy-section {
    padding: 0 1.5rem;
  }
}

.section-header-wrap {
  margin-bottom: 2.5rem;
}

.section-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #16a34a;
  margin-bottom: 0.75rem;
}

.section-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.section-desc {
  font-size: 1rem;
  color: rgba(7, 8, 11, 0.7);
  max-width: 720px;
}

.articles-flow {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
  max-width: 800px;
}

.article-box {
  padding: 1.75rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
}

.article-box__head {
  margin-bottom: 0.5rem;
}

.article-num {
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  font-weight: 700;
  color: #16a34a;
}

.article-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.article-body {
  font-size: 0.95rem;
  line-height: 1.65;
  color: rgba(7, 8, 11, 0.75);
}

.legal-bottom-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(7, 8, 11, 0.1);
}

.legal-sub-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.85rem;
  font-weight: 600;
  color: #07080b;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.legal-sub-link:hover {
  color: #16a34a;
}
</style>
