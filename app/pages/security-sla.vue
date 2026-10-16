<script setup lang="ts">
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'Security Architecture & Service Level Agreement (SLA)',
  description: 'Kairav Studio security posture, 99.9% production uptime commitments, zero-trust infrastructure, automated incident response, and SLA remediation policies in Yogyakarta.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

const sections = [
  {
    num: 'SECTION 01',
    title: '99.9% Production Uptime SLA & High Availability',
    body: 'For client digital products hosted via our recommended managed edge networks (Cloudflare, Vercel, AWS Edge), Kairav Studio commits to an operational availability target of 99.9% uptime per calendar month. This excludes pre-announced scheduled maintenance windows and upstream tier-1 ISP outages. In the event of an unscheduled outage exceeding our threshold, eligible clients on active maintenance retainers receive pro-rata service credits applied toward subsequent billing periods.'
  },
  {
    num: 'SECTION 02',
    title: 'Zero-Trust Architecture & Static-First Attack Surface Elimination',
    body: 'Our core architectural doctrine prioritizes Static Site Generation (SSG) with targeted island hydration over monolithic server-side rendering. By compiling production sites to static HTML, CSS, and immutable asset hashes, we eliminate traditional attack vectors such as SQL injections, server execution exploits, and database credential scraping at the edge. Every build incorporates strict Content Security Policies (CSP), HTTP Strict Transport Security (HSTS), and Subresource Integrity (SRI) headers.'
  },
  {
    num: 'SECTION 03',
    title: 'Data Encryption Standards & Zero Unnecessary Retention',
    body: 'All traffic to and from Kairav Studio infrastructure is encrypted in transit via modern TLS 1.3 cryptographic protocols with perfect forward secrecy. Sensitive credentials, API tokens, and client secrets are managed exclusively through hardware-backed secret managers (e.g. AWS KMS, Doppler, Cloudflare Secrets) and never committed to source repositories. We enforce a zero-bloat tracking policy: user data submitted through lead capture forms is never monetized, brokered, or shared with third-party tracking conglomerates.'
  },
  {
    num: 'SECTION 04',
    title: 'Incident Severity Matrix & Mean Time to Remediation (MTTR)',
    body: 'Production incidents are categorized into three structured severity tiers: Severity 1 (Critical Outage) with triage commencing in < 1 hour and continuous updates; Severity 2 (Major Impairment) with triage within < 4 hours; and Severity 3 (Minor Defect) with triage and scheduled patch within < 24 business hours.'
  },
  {
    num: 'SECTION 05',
    title: 'Vulnerability Disclosure & Proactive Code Auditing',
    body: 'Kairav Studio operates an internal security review protocol led by engineers with offensive security and CTF backgrounds. Prior to production release, applications undergo automated dependency vulnerability audits (npm audit, Trivy, Dependabot) and manual logic verification. We welcome responsible vulnerability disclosures from security researchers and clients at hello@kairav.studio, with an initial acknowledgment SLA of 24 hours.'
  },
  {
    num: 'SECTION 06',
    title: 'Disaster Recovery, Automated Rollbacks & Backup Redundancy',
    body: 'Continuous deployment pipelines feature automated instant rollback triggers to the last verified healthy production build hash in the event of post-deploy smoke test failures. Database schemas on active client systems utilize daily point-in-time recovery (PITR) backups with automated cross-region replication.'
  }
]
</script>

<template>
  <main class="legal-page">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. DARK BLUEPRINT HERO (#07080b)                                        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="legal-hero-section" aria-label="Security and SLA Header">
      <div class="legal-container">
        <!-- Top Telemetry Header Bar -->
        <div class="legal-telemetry-bar">
          <div class="telemetry-left">
            <span class="telemetry-text">SECURITY POSTURE & SERVICE LEVEL AGREEMENT</span>
          </div>
          <div class="telemetry-right">
            <span class="telemetry-text">LAST AUDITED: 2026-10-10</span>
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
              Security Dossier
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Continuous Hardening
            </div>

            <div class="dossier-card">
              <span class="dossier-label">PRODUCTION UPTIME TARGET</span>
              <span class="dossier-val font-accent text-[#b6ff5c]">99.9% Availability SLA</span>
              <span class="dossier-desc">Backed by global edge CDN distribution and multi-region health checks.</span>
            </div>

            <div class="dossier-card">
              <span class="dossier-label">INCIDENT RESPONSE</span>
              <span class="dossier-val">&lt; 1 Hour P1 Triage</span>
              <span class="dossier-desc">Rapid emergency response for critical production outages.</span>
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="legal-meta-top">
              <nav class="legal-breadcrumbs" aria-label="Breadcrumbs">
                <NuxtLink to="/">Studio</NuxtLink>
                <span class="crumb-sep">/</span>
                <span class="crumb-current">Security & SLA</span>
              </nav>

              <span class="legal-badge-pill">
                HARDENED PROTOCOL
              </span>
            </div>

            <h1 class="legal-hero-title">
              Security Architecture & <span class="title-highlight">Service Level Agreement.</span>
            </h1>

            <p class="legal-hero-summary">
              Definitive engineering standards for high-availability production uptime, zero-trust infrastructure, incident response, and code auditing.
            </p>

            <div class="legal-action-row">
              <AppButton to="/contact" variant="lime" size="md">
                Inquire Enterprise SLA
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
    <section class="policy-section" aria-label="Security Specifications">
      <div class="legal-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Specifications
            </div>
            <div class="rail-pill">
              {{ sections.length }} Core Commitments
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main main-light">
            <div class="section-header-wrap">
              <span class="section-eyebrow">01 · RESILIENCE & RELIABILITY FRAMEWORK</span>
              <h2 class="section-title">Enterprise Uptime, Zero-Trust Hardening & SLA Guarantees.</h2>
              <p class="section-desc">
                Comprehensive engineering standards governing code security, production hosting reliability, scheduled maintenance, and incident triage.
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
              <NuxtLink to="/terms" class="legal-sub-link">
                <span>Review Terms of Service</span>
                <span aria-hidden="true">→</span>
              </NuxtLink>
              <NuxtLink to="/privacy-policy" class="legal-sub-link">
                <span>View Privacy Policy</span>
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
