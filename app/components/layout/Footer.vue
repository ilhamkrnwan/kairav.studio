<script setup lang="ts">
import { ref } from 'vue'

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()

const copied = ref(false)
const copyEmail = async () => {
  const email = 'info@kairavstudio.com'
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    window.location.href = `mailto:${email}`
  }
}
</script>

<template>
  <footer id="site-footer" class="site-footer" role="contentinfo">
    <!-- Top Hairline Accent -->
    <div class="footer-accent-rule" aria-hidden="true" />

    <div class="footer-container">
      <!-- ── 1. UPPER DECK: Monumental CTA Banner ──────── -->
      <section class="footer-cta-card" aria-label="Call to action">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>

        <div class="cta-card__inner">
          <h2 class="cta-card__headline">
            Let’s Build Something That Defines Your Brand and Drives Real Growth.
          </h2>
          <p class="cta-card__desc">
            Kairav Studio helps ambitious teams turn bold ideas into high-velocity websites, scalable systems, and automated workflows.
          </p>

          <div class="cta-card__actions">
            <AppButton to="/contact" variant="lime" size="lg" id="footer-main-cta">
              {{ t('Start a Project') }}
            </AppButton>

            <div class="clonix-rating-pill" aria-label="5 star client rating">
              <span class="clonix-rating-pill__star" aria-hidden="true">★</span>
              <span class="clonix-rating-pill__label">5 Star Ratings · Trusted by 50+ Modern Teams</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ── 2. BRAND BAR ──────────────────────────────── -->
      <div class="footer-brand-bar">
        <div class="footer-brand-bar__left">
          <NuxtLink :to="localePath('/')" class="footer-logo" aria-label="Kairav Studio Home">
            <img src="/logo-mark.avif" alt="" class="footer-logo__mark" width="30" height="30" />
            <span class="footer-logo__text">KAIRAV<span class="footer-logo__studio">.studio</span></span>
          </NuxtLink>
        </div>

        <div class="footer-brand-bar__right">
          <span class="availability-status">
            <span class="availability-dot" aria-hidden="true" />
            <span class="availability-text">AVAILABLE FOR PROJECTS · YOGYAKARTA, ID</span>
          </span>
        </div>
      </div>

      <!-- ── 3. LOWER DECK: Architectural Multi-Column Grid with Lines ── -->
      <div class="footer-grid-wrapper">
        <div class="lime-top-divider" aria-hidden="true" />

        <span class="line-cross cross--c0" aria-hidden="true">+</span>
        <span class="line-cross cross--c1" aria-hidden="true">+</span>
        <span class="line-cross cross--c2" aria-hidden="true">+</span>
        <span class="line-cross cross--c3" aria-hidden="true">+</span>

        <div class="footer-nav-grid">
          <!-- Column 1: QUICK LINKS -->
          <div class="footer-grid-col footer-grid-col--col1">
            <div class="col-content">
              <h3 class="nav-col-title">QUICK LINKS.</h3>
              <ul class="nav-list" role="list">
                <li><NuxtLink :to="localePath('/')" class="nav-link">Home</NuxtLink></li>
                <li><NuxtLink :to="localePath('/about')" class="nav-link">{{ t('About') }}</NuxtLink></li>
                <li><NuxtLink :to="localePath('/teams')" class="nav-link">{{ t('Teams') }}</NuxtLink></li>
                <li><NuxtLink :to="localePath('/services')" class="nav-link">{{ t('Services') }}</NuxtLink></li>
                <li><NuxtLink :to="localePath('/works')" class="nav-link">{{ t('Work') }}</NuxtLink></li>
                <li><NuxtLink :to="localePath('/tools')" class="nav-link">{{ t('Tools') }}</NuxtLink></li>
                <li><NuxtLink :to="localePath('/insights')" class="nav-link">{{ t('Insights') }}</NuxtLink></li>
                <li><NuxtLink :to="localePath('/contact')" class="nav-link">{{ t('Contact') }}</NuxtLink></li>
              </ul>
            </div>

            <div class="footer-copyright-wrap">
              <span class="footer-copyright">Copyright © {{ year }} Kairav Studio</span>
            </div>
          </div>

          <!-- Column 2: CONTACT & FOLLOW -->
          <div class="footer-grid-col footer-grid-col--col2">
            <div class="col-content">
              <h3 class="nav-col-title">CONTACT</h3>
              <ul class="nav-list" role="list">
                <li>
                  <div class="email-copy-row">
                    <a href="mailto:info@kairavstudio.com" class="nav-link nav-link--highlight">info@kairavstudio.com</a>
                    <button
                      type="button"
                      class="footer-copy-btn"
                      :class="{ copied }"
                      aria-label="Copy email address"
                      title="Copy email to clipboard"
                      @click="copyEmail"
                    >
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                      </svg>
                      <span class="copy-label">{{ copied ? 'Copied!' : 'Copy' }}</span>
                    </button>
                  </div>
                </li>
                <li>
                  <span class="nav-text-muted">17 Mataram St, Yogyakarta, ID</span>
                </li>
                <li>
                  <a href="https://wa.me/6282241907338" target="_blank" rel="noopener noreferrer" class="nav-link">
                    +62 822 4190 7338
                  </a>
                </li>
              </ul>

              <div class="sub-col-block">
                <h3 class="nav-col-title">FOLLOW</h3>
                <ul class="nav-list" role="list">
                  <li><a href="https://github.com/kairavstudio" target="_blank" rel="noopener noreferrer" class="nav-link">GitHub</a></li>
                  <li><a href="https://threads.net/@kairavstudio" target="_blank" rel="noopener noreferrer" class="nav-link">Threads</a></li>
                  <li><a href="https://instagram.com/kairavstudio" target="_blank" rel="noopener noreferrer" class="nav-link">Instagram</a></li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Column 3: LEGAL -->
          <div class="footer-grid-col footer-grid-col--col3">
            <div class="col-content">
              <h3 class="nav-col-title">LEGAL</h3>
              <ul class="nav-list" role="list">
                <li><NuxtLink :to="localePath('/privacy-policy')" class="nav-link">Privacy Policy</NuxtLink></li>
                <li><NuxtLink :to="localePath('/terms')" class="nav-link">Terms & Conditions</NuxtLink></li>
                <li><NuxtLink :to="localePath('/security-sla')" class="nav-link">Security & SLA</NuxtLink></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="grid-bottom-line" aria-hidden="true" />
        <span class="line-cross cross--b0" aria-hidden="true">+</span>
        <span class="line-cross cross--b1" aria-hidden="true">+</span>
        <span class="line-cross cross--b2" aria-hidden="true">+</span>
        <span class="line-cross cross--b3" aria-hidden="true">+</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  overflow: hidden;
  padding-top: clamp(3rem, 5vw, 5rem);
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
  isolation: isolate;
}

.footer-accent-rule {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.08) 15%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0.08) 85%,
    transparent 100%
  );
}

.footer-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 88rem;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 4vw, 3.5rem);
}

.footer-cta-card {
  position: relative;
  background: rgba(11, 12, 16, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 4px;
  padding: clamp(2.5rem, 5vw, 4.5rem) clamp(1.75rem, 4vw, 3.5rem);
  margin-bottom: clamp(3rem, 5vw, 4.5rem);
  box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.55);
}

.grid-cross {
  position: absolute;
  width: 14px;
  height: 14px;
  line-height: 14px;
  text-align: center;
  font-family: var(--font-mono, monospace);
  font-size: 13px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.35);
  user-select: none;
  pointer-events: none;
  z-index: 5;
}

.cross--tl { top: -7px; left: -7px; }
.cross--tr { top: -7px; right: -7px; }
.cross--bl { bottom: -7px; left: -7px; }
.cross--br { bottom: -7px; right: -7px; }

.cta-card__inner {
  max-width: 52rem;
}

.cta-card__headline {
  font-family: var(--font-heading, "Inter", sans-serif);
  font-size: clamp(2.1rem, 4.2vw, 3.85rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: #f8f5ec;
  margin: 0 0 1.25rem 0;
}

.cta-card__desc {
  font-family: var(--font-body, "Inter", sans-serif);
  font-size: clamp(1rem, 1.35vw, 1.2rem);
  line-height: 1.55;
  color: #a1a1aa;
  margin: 0 0 2.25rem 0;
  max-width: 44rem;
}

.cta-card__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem 2rem;
}

.clonix-cta-button {
  display: inline-flex;
  align-items: center;
  background: #f8f5ec;
  color: #07080b;
  text-decoration: none;
  border-radius: 4px;
  padding: 3px 3px 3px 18px;
  font-family: var(--font-heading, "Inter", sans-serif);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  transition:
    transform 200ms cubic-bezier(0.16, 1, 0.3, 1),
    background-color 200ms ease,
    box-shadow 200ms ease;
  box-shadow: 0 8px 24px -6px rgba(255, 255, 255, 0.2);
}

.clonix-cta-button:hover {
  background-color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -4px rgba(255, 255, 255, 0.3);
}

.clonix-cta-button__text {
  padding-right: 14px;
}

.clonix-cta-button__box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  background: #07080b;
  color: #ffffff;
  border-radius: 3px;
  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
}

.clonix-cta-button:hover .clonix-cta-button__box {
  transform: translateX(2px);
}

.clonix-rating-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-body, "Inter", sans-serif);
  font-size: 0.88rem;
  color: #d4d4d8;
}

.clonix-rating-pill__star {
  color: #f8f5ec;
  font-size: 1rem;
  line-height: 1;
}

.clonix-rating-pill__label {
  letter-spacing: -0.01em;
}

.footer-brand-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
  padding-bottom: 1.5rem;
}

.footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: #f8f5ec;
}

.footer-logo__mark {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.footer-logo__text {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #ffffff;
  display: inline-flex;
  align-items: baseline;
}

.footer-logo__studio {
  color: #f8f5ec;
  font-weight: 700;
  opacity: 0.7;
}

.availability-status {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: #71717a;
}

.availability-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4f7d18;
  box-shadow: 0 0 8px rgba(79, 125, 24, 0.6);
  animation: statusPulse 2.5s ease-in-out infinite;
}

@keyframes statusPulse {
  0%, 100% { opacity: 0.7; transform: scale(0.95); }
  50% { opacity: 1; transform: scale(1.15); }
}

.footer-grid-wrapper {
  position: relative;
  width: 100%;
}

.lime-top-divider {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
  opacity: 0.65;
  box-shadow: none;
  z-index: 3;
}

.grid-bottom-line {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.12);
  z-index: 3;
}

.footer-nav-grid {
  display: grid;
  grid-template-columns: 1fr;
  position: relative;
  z-index: 2;
}

@media (min-width: 640px) {
  .footer-nav-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer-nav-grid {
    grid-template-columns: 1.6fr 1.4fr 1.2fr;
  }
}

.footer-grid-col {
  position: relative;
  padding: clamp(2rem, 3.5vw, 3.25rem) clamp(1.25rem, 2.25vw, 2.25rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 24rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

@media (min-width: 640px) {
  .footer-grid-col {
    border-right: 1px solid rgba(255, 255, 255, 0.12);
  }
  .footer-grid-col:nth-child(2n) {
    border-right: none;
  }
}

@media (min-width: 1024px) {
  .footer-grid-col {
    border-bottom: none;
    border-right: 1px solid rgba(255, 255, 255, 0.12) !important;
  }
  .footer-grid-col:first-child {
    border-left: 1px solid rgba(255, 255, 255, 0.12);
  }
  .footer-grid-col:last-child {
    border-right: 1px solid rgba(255, 255, 255, 0.12) !important;
  }
}

.line-cross {
  position: absolute;
  width: 14px;
  height: 14px;
  line-height: 14px;
  text-align: center;
  font-family: var(--font-mono, monospace);
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
  user-select: none;
  pointer-events: none;
  z-index: 5;
  display: none;
}

@media (min-width: 1024px) {
  .line-cross {
    display: block;
  }
  .cross--c0 { top: -7px; left: -7px; }
  .cross--c1 { top: -7px; left: calc(38.1% - 7px); }
  .cross--c2 { top: -7px; left: calc(71.43% - 7px); }
  .cross--c3 { top: -7px; right: -7px; }

  .cross--b0 { bottom: -7px; left: -7px; color: rgba(255, 255, 255, 0.35); }
  .cross--b1 { bottom: -7px; left: calc(38.1% - 7px); color: rgba(255, 255, 255, 0.35); }
  .cross--b2 { bottom: -7px; left: calc(71.43% - 7px); color: rgba(255, 255, 255, 0.35); }
  .cross--b3 { bottom: -7px; right: -7px; color: rgba(255, 255, 255, 0.35); }
}

.col-content {
  display: flex;
  flex-direction: column;
}

.nav-col-title {
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8e8e93;
  margin: 0 0 1.25rem 0;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.nav-link {
  font-family: var(--font-body, "Inter", sans-serif);
  font-size: 0.95rem;
  font-weight: 400;
  color: #e4e4e7;
  text-decoration: none;
  transition: color 180ms ease, transform 180ms ease;
  display: inline-block;
}

.nav-link:hover {
  color: #ffffff;
  transform: translateX(3px);
}

.nav-link--highlight {
  font-weight: 500;
  color: #f8f5ec;
}

.nav-link--highlight:hover {
  color: #ffffff;
}

.nav-text-muted {
  font-family: var(--font-mono, monospace);
  font-size: 0.78rem;
  color: #a1a1aa;
  line-height: 1.5;
  display: block;
}

.sub-col-block {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.email-copy-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.footer-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.5rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 3px;
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  color: #a1a1aa;
  cursor: pointer;
  transition: all 180ms ease;
}

.footer-copy-btn:hover {
  color: #f8f5ec;
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.14);
}

.footer-copy-btn.copied {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.2);
}

.footer-copyright-wrap {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
}

.footer-copyright {
  font-family: var(--font-body, "Inter", sans-serif);
  font-size: 0.88rem;
  color: #8e8e93;
  letter-spacing: -0.01em;
}

@media (prefers-reduced-motion: reduce) {
  .availability-dot {
    animation: none !important;
  }
  .clonix-cta-button,
  .clonix-cta-button__box,
  .nav-link {
    transition: none !important;
    transform: none !important;
  }
}
</style>
