<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'Contact & Project Intake Protocol',
  description: 'Start your project with Kairav Studio. Direct intake for high-velocity websites, custom web applications, SEO/GEO architecture, and AI automation in Yogyakarta. 24-hour response turnaround.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

// Available services for interactive intake matrix
const serviceOptions = [
  {
    id: 'web-astro',
    code: '01',
    category: 'High-Velocity Web',
    title: 'High-Velocity Web & Performance Platforms',
    label: 'High-Velocity Web / Astro & Nuxt',
    desc: 'Bespoke marketing websites and digital storefronts engineered for sub-second load times, 100/100 Core Web Vitals, and responsive tactile interactions.',
    standard: 'Guaranteed < 1.0s LCP · 100% Core Web Vitals',
    specs: ['Nuxt 4 / Astro 5', 'Tailwind v4 & GSAP', 'Headless CMS & Edge CDN']
  },
  {
    id: 'web-app',
    code: '02',
    category: 'Full-Stack Application',
    title: 'Bespoke SaaS & Full-Stack Systems',
    label: 'Custom Web App / SaaS',
    desc: 'Scalable multi-tenant web platforms, client portals, and administrative engines built with solid boundaries, type safety, and modular backend APIs.',
    standard: 'Zero-Trust Auth · End-to-End Type Safety',
    specs: ['Vue 3 / React Ecosystem', 'PostgreSQL / Supabase', 'Role-Based Auth & Real-Time Sync']
  },
  {
    id: 'ai-workflows',
    code: '03',
    category: 'Autonomous Systems',
    title: 'AI Automation & Agentic Pipelines',
    label: 'AI Automation & Workflows',
    desc: 'Intelligent process automation, multimodal AI integrations, and autonomous LLM agents that eliminate manual overhead and streamline operational pipelines.',
    standard: 'Deterministic JSON Schemas · High-Reliability Ops',
    specs: ['Gemini API & Antigravity SDK', 'Structured Data Extraction', 'Autonomous Event Triggers']
  },
  {
    id: 'seo-geo',
    code: '04',
    category: 'Visibility Architecture',
    title: 'Technical SEO & Generative Engine Indexing',
    label: 'SEO & GEO Architecture',
    desc: 'Search dominance engineered through semantic HTML, JSON-LD knowledge graphs, programmatic content clustering, and Generative Engine Optimization (GEO).',
    standard: 'GEO & LLM Citation Audit · Schema Graph Validation',
    specs: ['Structured Entity Schema', 'Core Web Vitals Remediation', 'AI Search Engine Readiness']
  },
  {
    id: 'design-systems',
    code: '05',
    category: 'Visual Engineering',
    title: 'Design Systems & Architectural Branding',
    label: 'Design System & Branding',
    desc: 'Comprehensive Figma component libraries, multi-tier typography scales, kinetic motion rules, and cross-platform token architectures that keep products coherent.',
    standard: 'Design Token Sync · 60fps Kinetic Precision',
    specs: ['Figma Token Architecture', 'Dark/Light Studio Themes', 'Kinetic Micro-Interactions']
  },
  {
    id: 'iot-connected',
    code: '06',
    category: 'Hardware & Edge',
    title: 'IoT Telemetry & Connected Edge Systems',
    label: 'IoT & Connected Systems',
    desc: 'Real-time sensor monitoring dashboards, bi-directional edge device communication, and low-latency hardware control interfaces with instant feedback loops.',
    standard: 'Sub-50ms Telemetry · Resilient Edge Gateways',
    specs: ['MQTT & WebSockets', 'Hardware API Gateways', 'Real-Time Edge Dashboards']
  }
]

// Timeline options with sprint clarity
const timelineOptions = [
  {
    id: 'urgent',
    code: 'T1',
    window: '< 3 Weeks',
    label: 'Urgent (< 3 Weeks)',
    tier: 'Fast-Track Sprint',
    desc: 'Rapid production sprint for high-priority landing experiences, urgent audits, or immediate performance remediation.',
    commitment: 'Dedicated Senior Engineer · Staging Deploys in 7 Days'
  },
  {
    id: 'standard',
    code: 'T2',
    window: '1–2 Months',
    label: 'Standard (1–2 Months)',
    tier: 'Standard Studio Cadence',
    desc: 'Recommended timeline for full-scale website launches, custom MVP builds, and complete design-to-production workflows.',
    commitment: 'Comprehensive UX/UI Sprint · Milestone QA Reviews'
  },
  {
    id: 'strategic',
    code: 'T3',
    window: '2–4 Months',
    label: 'Strategic (2–4 Months)',
    tier: 'Strategic Enterprise Build',
    desc: 'Ideal for multi-service platforms, complex backend integrations, legacy system migrations, or enterprise products.',
    commitment: 'Multi-Milestone Phasing · Architecture Discovery Included'
  },
  {
    id: 'retainer',
    code: 'T4',
    window: 'Ongoing Retainer',
    label: 'Ongoing Studio Retainer',
    tier: 'Dedicated Engineering Lab',
    desc: 'Continuous dedicated sprint allocation for product evolution, recurring feature velocity, and ongoing conversion optimization.',
    commitment: 'Dedicated Monthly Hours · Priority Slack & Linear Access'
  }
]

// Budget options with calibration clarity
const budgetOptions = [
  {
    id: 'tier-1',
    code: 'B1',
    bracket: '< $2,500',
    localNote: '~Rp 15M–35M',
    label: '< $2,500 (~Rp 15M–35M)',
    tier: 'Targeted Build',
    desc: 'Single high-performance landing experience, focused UI/UX component revamp, or Core Web Vitals remediation.',
    scope: '1-3 Page Core Scope · Direct Implementation'
  },
  {
    id: 'tier-2',
    code: 'B2',
    bracket: '$2,500–$7,500',
    localNote: '~Rp 35M–100M',
    label: '$2,500–$7,500 (~Rp 35M–100M)',
    tier: 'Core Studio Platform',
    desc: 'Full studio-grade website, custom CMS architecture, kinetic animations, and end-to-end technical SEO configuration.',
    scope: 'Recommended for Startups & Scaleups · Full Production'
  },
  {
    id: 'tier-3',
    code: 'B3',
    bracket: '$7,500–$15,000+',
    localNote: '~Rp 100M+',
    label: '$7,500–$15,000+ (~Rp 100M+)',
    tier: 'Enterprise Production',
    desc: 'End-to-end custom SaaS application, automated AI agent workflows, multi-region architecture, or comprehensive design systems.',
    scope: 'Complex Logic & Integrations · Enterprise Readiness'
  },
  {
    id: 'flexible',
    code: 'B4',
    bracket: 'Scope-Driven Discovery',
    localNote: 'Tailored Calibration',
    label: "Let's Discuss Scope First",
    tier: 'Custom Specification',
    desc: 'Exploratory scope or custom tender specs. We calibrate pricing and milestone delivery directly against your exact requirements.',
    scope: 'Preliminary Architecture Call & Detailed Milestone Proposal'
  }
]

// Direct contact channels
const contactChannels = [
  {
    title: 'Direct Mail & RFPs',
    detail: 'hello@kairav.studio',
    href: 'mailto:hello@kairav.studio',
    note: 'For detailed briefs, RFPs, pitch decks, and technical specs.',
    action: 'Copy Email',
    isCopy: true
  },
  {
    title: 'Direct WhatsApp Line',
    detail: '+62 822 4190 7338',
    href: 'https://wa.me/6282241907338?text=Hello%20Kairav%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.',
    note: 'Fast messaging for initial alignments, quick questions, and fit check.',
    action: 'Open WhatsApp',
    isCopy: false,
    external: true
  },
  {
    title: 'Studio Engineering Lab',
    detail: '17 Mataram St, Yogyakarta, ID',
    href: 'https://maps.google.com/?q=Mataram+St+Yogyakarta',
    note: 'Base headquarters. In-person sprint sessions by prior appointment.',
    action: 'View Map',
    isCopy: false,
    external: true
  },
  {
    title: 'Code Integrity & OSS',
    detail: 'github.com/ilhamkrnwan',
    href: 'https://github.com/ilhamkrnwan/kairav.studio',
    note: 'Public repositories, open source utilities, and architecture blueprints.',
    action: 'Explore GitHub',
    isCopy: false,
    external: true
  }
]

// Intake Protocol Steps
const protocolSteps = [
  {
    num: '01',
    tag: '< 24 Hours',
    title: 'Triage & Feasibility Review',
    desc: 'Our engineering leads review your brief, assess architectural feasibility, check our delivery pipeline, and confirm availability.'
  },
  {
    num: '02',
    tag: '20 Mins',
    title: 'Focused Alignment Call',
    desc: 'A direct conversation with engineers — no sales fluff. We discuss goals, performance bottlenecks, tech stacks, and team workflows.'
  },
  {
    num: '03',
    tag: 'Fixed Scope',
    title: 'Architectural Blueprint & Proposal',
    desc: 'You receive a structured proposal outlining exact deliverables, milestones, fixed pricing, and an architectural recommendation.'
  },
  {
    num: '04',
    tag: 'Sprint Zero',
    title: 'Kickoff & Production Sprints',
    desc: 'Shared GitHub repos, automated staging preview links, and asynchronous weekly video demos keep progress completely transparent.'
  }
]

// Prospective Client FAQs
const clientFaqs = [
  {
    q: 'How fast will I hear back after submitting an inquiry?',
    a: 'We review every incoming inquiry within 24 hours (usually within 2–4 hours during Indonesia business hours, UTC+7). You will receive a direct reply from our engineering leads with initial thoughts and next steps.'
  },
  {
    q: 'Do you work on fixed-price projects or monthly retainers?',
    a: 'We offer both! For defined builds like new websites, MVPs, and migrations, we provide transparent fixed-price milestones so there are no billing surprises. For evolving products, we offer dedicated monthly engineering retainers.'
  },
  {
    q: 'Can you redesign or optimize an existing codebase, or do you only build from scratch?',
    a: 'We frequently audit, optimize, and refactor existing applications. Whether you need a Core Web Vitals speed audit, a frontend migration, or AI integration into an existing stack, we can step in and deliver.'
  },
  {
    q: 'Do you work with international clients outside Indonesia?',
    a: 'Yes. Over 70% of our workflow is async-first. We collaborate smoothly with founders and teams across North America, Europe, Singapore, and Australia using GitHub, Figma, Linear, and Loom.'
  },
  {
    q: 'What do I need to prepare before our first conversation?',
    a: 'Just a clear problem statement or business goal! You do not need finished wireframes or a 20-page document. If you have links to references, current metrics, or rough notes, that is more than enough to get started.'
  }
]

// State for interactive scope matrix form
const selectedServices = ref<string[]>(['web-astro'])
const selectedTimeline = ref<string>('standard')
const selectedBudget = ref<string>('tier-2')

// 4-Phase Progressive Questionnaire State
const currentPhase = ref(1)
const totalPhases = 4

const phaseNames = [
  { step: 1, label: 'Capabilities Scope', short: 'Scope', description: 'What capabilities do you require?' },
  { step: 2, label: 'Launch Timeline', short: 'Timeline', description: 'Target Launch Timeline' },
  { step: 3, label: 'Budget Allocation', short: 'Budget', description: 'Estimated Budget Allocation' },
  { step: 4, label: 'Brief & Details', short: 'Contact', description: 'Your Details & Project Brief' }
]

const canProceedToNext = computed(() => {
  if (currentPhase.value === 1) {
    return selectedServices.value.length > 0
  }
  if (currentPhase.value === 2) {
    return !!selectedTimeline.value
  }
  if (currentPhase.value === 3) {
    return !!selectedBudget.value
  }
  return true
})

const nextPhase = () => {
  if (currentPhase.value < totalPhases && canProceedToNext.value) {
    currentPhase.value++
  }
}

const prevPhase = () => {
  if (currentPhase.value > 1) {
    currentPhase.value--
  }
}

const goToPhase = (phaseNum: number) => {
  if (phaseNum >= 1 && phaseNum <= totalPhases) {
    currentPhase.value = phaseNum
  }
}

const selectedServiceLabels = computed(() => {
  return serviceOptions
    .filter(s => selectedServices.value.includes(s.id))
    .map(s => s.label)
})

const selectedTimelineLabel = computed(() => {
  return timelineOptions.find(t => t.id === selectedTimeline.value)?.label || 'Not chosen'
})

const selectedBudgetLabel = computed(() => {
  return budgetOptions.find(b => b.id === selectedBudget.value)?.label || 'Not chosen'
})

const formName = ref('')
const formEmail = ref('')
const formPhone = ref('')
const formCompany = ref('')
const formMessage = ref('')

const isSubmitting = ref(false)
const submitSuccess = ref(false)
const copiedEmail = ref(false)

// Live Studio Clock (WIB UTC+7)
const liveClock = ref('--:--:-- WIB')
let clockInterval: any = null

const updateClock = () => {
  const now = new Date()
  // Offset to UTC+7 (WIB)
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000)
  const wibDate = new Date(utc + (3600000 * 7))
  const hrs = String(wibDate.getHours()).padStart(2, '0')
  const mins = String(wibDate.getMinutes()).padStart(2, '0')
  const secs = String(wibDate.getSeconds()).padStart(2, '0')
  liveClock.value = `${hrs}:${mins}:${secs} WIB`
}

onMounted(() => {
  updateClock()
  clockInterval = setInterval(updateClock, 1000)
})

onUnmounted(() => {
  if (clockInterval) clearInterval(clockInterval)
})

const toggleService = (id: string) => {
  if (selectedServices.value.includes(id)) {
    selectedServices.value = selectedServices.value.filter(s => s !== id)
  } else {
    selectedServices.value.push(id)
  }
}

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedEmail.value = true
    setTimeout(() => {
      copiedEmail.value = false
    }, 2500)
  } catch (err) {
    console.error('Failed to copy', err)
  }
}

// Prefilled WhatsApp URL generator
const whatsappLink = computed(() => {
  const activeServiceLabels = serviceOptions
    .filter(s => selectedServices.value.includes(s.id))
    .map(s => s.label)
    .join(', ') || 'General Inquiry'

  const timelineLabel = timelineOptions.find(t => t.id === selectedTimeline.value)?.label || 'Standard'
  const budgetLabel = budgetOptions.find(b => b.id === selectedBudget.value)?.label || 'Flexible'

  const text = `Hello Kairav Studio! I want to discuss a project:%0A%0A` +
    `*Name:* ${encodeURIComponent(formName.value || 'Client')}%0A` +
    `*Email:* ${encodeURIComponent(formEmail.value || 'Not provided')}%0A` +
    (formCompany.value ? `*Company:* ${encodeURIComponent(formCompany.value)}%0A` : '') +
    `*Capabilities:* ${encodeURIComponent(activeServiceLabels)}%0A` +
    `*Timeline:* ${encodeURIComponent(timelineLabel)}%0A` +
    `*Budget:* ${encodeURIComponent(budgetLabel)}%0A` +
    (formMessage.value ? `%0A*Brief:* ${encodeURIComponent(formMessage.value)}` : '')

  return `https://wa.me/6282241907338?text=${text}`
})

const handleSubmit = () => {
  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    submitSuccess.value = true
  }, 700)
}
</script>

<template>
  <main class="contact-page-main">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. HERO BAND (Dark Blueprint Architecture #07080b)                      -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="contact-hero-section" aria-label="Contact Overview">
      <!-- Background Rotating Watermark -->
      <div class="hero-watermark" aria-hidden="true">
        <svg viewBox="0 0 100 100" fill="none" class="rotor-svg">
          <path
            d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.6142 50 100C50 72.6142 72.6142 50 100 50C72.6142 50 50 27.6142 50 0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div class="contact-container">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <!-- Top Blueprint Telemetry Bar -->
        <div class="blueprint-meta-bar" aria-hidden="true">
          <div class="blueprint-meta-left">
            <span class="blueprint-mono">START YOUR PROJECT</span>
          </div>
          <div class="blueprint-meta-right">
            <span class="blueprint-mono">YOGYAKARTA, ID</span>
          </div>
        </div>

        <div class="band-row hero-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Direct Line
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse"></span>
              Accepting Inquiries
            </div>

            <!-- Studio Time Indicator -->
            <div class="studio-clock-card" id="studio-clock-widget">
              <span class="clock-label">STUDIO TIME (UTC+7)</span>
              <span class="clock-time font-mono text-sm tracking-wider text-[#22c55e]">{{ liveClock }}</span>
              <span class="clock-status">YOGYAKARTA LAB ACTIVE</span>
            </div>

            <!-- Rating Trust Signal -->
            <div class="rating-badge">
              <div class="rating-star-box">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="#eab308" class="star-icon" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span class="rating-val">4.9</span>
              </div>
              <span class="rating-sub">50+ Shipped Systems</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main hero-main">
            <div class="hero-header-wrap">
              <span class="hero-eyebrow">PROJECT INTAKE · ARCHITECTURAL BLUEPRINT</span>
              <h1 class="hero-title">Start with the Goal, the Problem, or the Bold Idea.</h1>
              <p class="hero-desc">
                We partner with ambitious founders, brands, and engineering teams to turn complex ideas into high-velocity websites, custom web applications, and AI-enabled systems. Tell us what needs to be built — we respond within 24 hours with honest engineering advice and next steps.
              </p>
            </div>

            <!-- Quick Action Direct Channels -->
            <div class="quick-channels-strip" aria-label="Quick Communication Options">
              <div class="quick-channel-card">
                <div class="quick-card-left">
                  <span class="quick-card-label">DIRECT EMAIL</span>
                  <a href="mailto:hello@kairav.studio" class="quick-card-value">hello@kairav.studio</a>
                </div>
                <button
                  type="button"
                  class="quick-copy-button"
                  @click="copyToClipboard('hello@kairav.studio')"
                  aria-label="Copy email address"
                >
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  <span>{{ copiedEmail ? 'Copied!' : 'Copy' }}</span>
                </button>
              </div>

              <div class="quick-channel-card">
                <div class="quick-card-left">
                  <span class="quick-card-label">INSTANT CHAT</span>
                  <a
                    href="https://wa.me/6282241907338?text=Hello%20Kairav%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20new%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    class="quick-card-value"
                  >
                    +62 822 4190 7338
                  </a>
                </div>
                <a
                  href="https://wa.me/6282241907338?text=Hello%20Kairav%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20new%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  class="quick-action-link"
                  aria-label="Open WhatsApp chat"
                >
                  <span>Chat</span>
                  <span aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <!-- Clean Protocol Telemetry Line (No Cluttered Badges / No System Icons) -->
            <div class="quick-telemetry-meta">
              <span class="telemetry-pill font-mono">
                <span class="telemetry-dot" aria-hidden="true"></span>
                <span>Avg Response &lt; 2.4 Hours</span>
              </span>
              <span class="telemetry-pill font-mono">
                <span class="telemetry-dot" aria-hidden="true"></span>
                <span>Mutual NDA Default Protocol</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 2. INTERACTIVE INQUIRY MATRIX (Light Architectural Grid)                -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="contact-intake-section" id="inquiry-form" aria-label="Project Scope and Inquiry Form">
      <div class="contact-container container-light">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row form-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag">
              Scope Matrix
            </div>

            <div class="rail-sticky-info">
              <h3 class="rail-info-title">Configurable Intake</h3>
              <p class="rail-info-desc">
                Select your required project disciplines and timeline. This helps us assign the right senior engineer and prepare an accurate estimate before our first call.
              </p>

              <div class="rail-proof-box">
                <div class="proof-avatars" aria-hidden="true">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=face"
                    alt="Team 1"
                    class="avatar-circle"
                    width="32"
                    height="32"
                    loading="lazy"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face"
                    alt="Team 2"
                    class="avatar-circle"
                    width="32"
                    height="32"
                    loading="lazy"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=96&h=96&fit=crop&crop=face"
                    alt="Team 3"
                    class="avatar-circle"
                    width="32"
                    height="32"
                    loading="lazy"
                  />
                </div>
                <span class="proof-text">Direct collaboration with senior designers & architects.</span>
              </div>

              <div class="rail-guarantee-note">
                <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="guarantee-check-svg" aria-hidden="true">
                  <path d="M3 8.5l3.5 3.5 6.5-7" />
                </svg>
                <span>Zero sales pressure. Straightforward technical assessment.</span>
              </div>
            </div>
          </aside>

          <!-- Right Main Form Container -->
          <div class="band-main main-light form-main">
            <div class="form-header-wrap">
              <h2 class="form-section-title">Configure Your Project Blueprint</h2>
              <p class="form-section-subtitle">
                Select what you need below, or simply drop in your brief. We will analyze your requirements and follow up promptly.
              </p>
            </div>

            <!-- Submission Status Alert -->
            <div v-if="submitSuccess" class="form-alert-banner" role="alert">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="alert-icon-svg" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <div class="alert-content">
                <h4 class="alert-heading">Inquiry Received</h4>
                <p class="alert-text">
                  Thank you, {{ formName || 'partner' }}! Your project notes have been queued. Our engineering lead will follow up at {{ formEmail || 'your email' }} within 24 hours.
                </p>
              </div>
            </div>

            <!-- Form Element (4-Phase Architecture) -->
            <form v-else class="intake-form" @submit.prevent="handleSubmit">
              <!-- Architectural Phase Stepper (Clean & Sophisticated) -->
              <div class="phase-stepper-header">
                <div class="stepper-meta-bar">
                  <div class="stepper-title-wrap">
                    <span class="stepper-phase-tag font-mono">PHASE 0{{ currentPhase }} OF 0{{ totalPhases }}</span>
                    <h3 class="stepper-current-heading">{{ phaseNames[currentPhase - 1]?.label }}</h3>
                  </div>
                  <span class="stepper-ratio-text font-mono">0{{ currentPhase }} / 0{{ totalPhases }}</span>
                </div>

                <!-- Minimal hairline line with active segment -->
                <div class="stepper-hairline-track" aria-hidden="true">
                  <div
                    class="stepper-hairline-fill"
                    :style="{ width: `${(currentPhase / totalPhases) * 100}%` }"
                  />
                </div>

                <!-- 4 Crisp Nav Station Links -->
                <div class="stepper-stations" role="tablist" aria-label="Questionnaire navigation">
                  <button
                    v-for="p in phaseNames"
                    :key="p.step"
                    type="button"
                    class="station-link"
                    :class="{
                      'is-active': currentPhase === p.step,
                      'is-completed': currentPhase > p.step
                    }"
                    :aria-current="currentPhase === p.step ? 'step' : undefined"
                    @click="goToPhase(p.step)"
                  >
                    <span class="station-index font-mono">0{{ p.step }}</span>
                    <span class="station-name">{{ p.short }}</span>
                    <svg v-if="currentPhase > p.step" viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="station-check-svg" aria-hidden="true">
                      <path d="M3 8.5l3.5 3.5 6.5-7" />
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Phase Content Body -->
              <div class="phase-content-container">
                <Transition name="phase-slide" mode="out-in">
                  <!-- PHASE 1: Service Disciplines -->
                  <div v-if="currentPhase === 1" key="phase-1" class="phase-view-block">
                    <div class="phase-intro-row">
                      <div>
                        <h3 class="phase-question-title">What capabilities do you require?</h3>
                        <p class="phase-question-desc">Select all disciplines that apply to your project. Multiple selections configure an integrated multi-track blueprint.</p>
                      </div>
                      <span class="phase-selected-counter font-mono">
                        {{ selectedServices.length }} Selected
                      </span>
                    </div>

                    <div class="capabilities-cards-grid" role="group" aria-label="Service capabilities">
                      <div
                        v-for="s in serviceOptions"
                        :key="s.id"
                        class="capability-card"
                        :class="{ 'is-selected': selectedServices.includes(s.id) }"
                        role="checkbox"
                        :aria-checked="selectedServices.includes(s.id)"
                        tabindex="0"
                        @click="toggleService(s.id)"
                        @keydown.space.prevent="toggleService(s.id)"
                        @keydown.enter.prevent="toggleService(s.id)"
                      >
                        <div class="card-top-row">
                          <span class="card-discipline-code font-mono">[{{ s.code }}] {{ s.category }}</span>
                          <div class="card-check-box" aria-hidden="true">
                            <svg v-if="selectedServices.includes(s.id)" viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" class="check-mark-svg">
                              <path d="M3 8.5l3.5 3.5 6.5-7" />
                            </svg>
                          </div>
                        </div>

                        <h4 class="card-main-title">{{ s.title }}</h4>
                        <p class="card-main-desc">{{ s.desc }}</p>

                        <!-- Standard / SLA Guarantee Line -->
                        <div class="card-standard-row">
                          <span class="standard-bullet font-mono">▪</span>
                          <span class="standard-text font-mono">{{ s.standard }}</span>
                        </div>

                        <div class="card-spec-tags">
                          <span v-for="spec in s.specs" :key="spec" class="spec-tag font-mono">
                            {{ spec }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- PHASE 2: Desired Timeline -->
                  <div v-else-if="currentPhase === 2" key="phase-2" class="phase-view-block">
                    <div class="phase-intro-row">
                      <div>
                        <h3 class="phase-question-title">Target Launch Timeline</h3>
                        <p class="phase-question-desc">Choose your target deployment window to calibrate sprint pacing, engineer allocation, and staging milestones.</p>
                      </div>
                    </div>

                    <div class="timeline-cards-grid" role="radiogroup" aria-label="Target timeline">
                      <div
                        v-for="t in timelineOptions"
                        :key="t.id"
                        class="timeline-card"
                        :class="{ 'is-selected': selectedTimeline === t.id }"
                        role="radio"
                        :aria-checked="selectedTimeline === t.id"
                        tabindex="0"
                        @click="selectedTimeline = t.id"
                        @keydown.space.prevent="selectedTimeline = t.id"
                        @keydown.enter.prevent="selectedTimeline = t.id"
                      >
                        <div class="card-top-row">
                          <span class="card-discipline-code font-mono">[{{ t.code }}] {{ t.tier }}</span>
                          <div class="card-radio-circle" aria-hidden="true">
                            <span v-if="selectedTimeline === t.id" class="radio-dot"></span>
                          </div>
                        </div>

                        <div class="timeline-window-row">
                          <span class="timeline-window-val">{{ t.window }}</span>
                        </div>

                        <p class="card-main-desc">{{ t.desc }}</p>

                        <div class="card-commitment-row">
                          <span class="commitment-bullet font-mono">▪</span>
                          <span class="commitment-text font-mono">{{ t.commitment }}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- PHASE 3: Estimated Investment -->
                  <div v-else-if="currentPhase === 3" key="phase-3" class="phase-view-block">
                    <div class="phase-intro-row">
                      <div>
                        <h3 class="phase-question-title">Estimated Budget Allocation</h3>
                        <p class="phase-question-desc">Calibrates the architectural fidelity, team composition, and delivery scope for your formal proposal.</p>
                      </div>
                    </div>

                    <div class="budget-cards-grid" role="radiogroup" aria-label="Budget allocation">
                      <div
                        v-for="b in budgetOptions"
                        :key="b.id"
                        class="budget-card"
                        :class="{ 'is-selected': selectedBudget === b.id }"
                        role="radio"
                        :aria-checked="selectedBudget === b.id"
                        tabindex="0"
                        @click="selectedBudget = b.id"
                        @keydown.space.prevent="selectedBudget = b.id"
                        @keydown.enter.prevent="selectedBudget = b.id"
                      >
                        <div class="card-top-row">
                          <span class="card-discipline-code font-mono">[{{ b.code }}] {{ b.tier }}</span>
                          <div class="card-radio-circle" aria-hidden="true">
                            <span v-if="selectedBudget === b.id" class="radio-dot"></span>
                          </div>
                        </div>

                        <div class="budget-bracket-row">
                          <span class="budget-bracket-val">{{ b.bracket }}</span>
                          <span class="budget-local-val font-mono">{{ b.localNote }}</span>
                        </div>

                        <p class="card-main-desc">{{ b.desc }}</p>

                        <div class="card-scope-row">
                          <span class="scope-bullet font-mono">▪</span>
                          <span class="scope-text font-mono">{{ b.scope }}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- PHASE 4: Personal / Project Details & Recap -->
                  <div v-else-if="currentPhase === 4" key="phase-4" class="phase-view-block">
                    <div class="phase-intro-row">
                      <div>
                        <h3 class="phase-question-title">Your Details & Project Brief</h3>
                        <p class="phase-question-desc">Direct dispatch to founder and principal engineering team. We will review your blueprint and respond within 24 hours.</p>
                      </div>
                    </div>

                    <!-- Clean Architectural Blueprint Summary Table -->
                    <div class="blueprint-summary-table">
                      <div class="summary-table-header">
                        <span class="font-mono text-xs uppercase tracking-wider font-semibold text-[#07080b]">Configured Blueprint Parameters</span>
                        <span class="font-mono text-[11px] text-[#07080b]/50">Review before dispatch</span>
                      </div>

                      <div class="summary-rows-wrap">
                        <div class="summary-data-row">
                          <span class="summary-data-label font-mono">01 Scope</span>
                          <div class="summary-data-content">
                            <div class="summary-tags-cluster">
                              <span v-for="t in selectedServiceLabels" :key="t" class="summary-tag font-mono">
                                {{ t }}
                              </span>
                            </div>
                          </div>
                          <button type="button" class="summary-change-link font-mono" @click="goToPhase(1)">Change</button>
                        </div>

                        <div class="summary-data-row">
                          <span class="summary-data-label font-mono">02 Timeline</span>
                          <span class="summary-data-val">{{ selectedTimelineLabel }}</span>
                          <button type="button" class="summary-change-link font-mono" @click="goToPhase(2)">Change</button>
                        </div>

                        <div class="summary-data-row">
                          <span class="summary-data-label font-mono">03 Budget</span>
                          <span class="summary-data-val">{{ selectedBudgetLabel }}</span>
                          <button type="button" class="summary-change-link font-mono" @click="goToPhase(3)">Change</button>
                        </div>
                      </div>
                    </div>

                    <div class="input-fields-grid mt-6">
                      <div class="field-item">
                        <label class="field-label" for="contact-name">
                          Your Name <span class="required-star">*</span>
                        </label>
                        <input
                          id="contact-name"
                          v-model="formName"
                          type="text"
                          required
                          placeholder="e.g. Alex Henderson"
                          class="custom-text-input"
                        />
                      </div>

                      <div class="field-item">
                        <label class="field-label" for="contact-email">
                          Work Email <span class="required-star">*</span>
                        </label>
                        <input
                          id="contact-email"
                          v-model="formEmail"
                          type="email"
                          required
                          placeholder="alex@company.com"
                          class="custom-text-input"
                        />
                      </div>

                      <div class="field-item">
                        <label class="field-label" for="contact-phone">
                          WhatsApp / Phone <span class="optional-tag">(Optional, for fast sync)</span>
                        </label>
                        <input
                          id="contact-phone"
                          v-model="formPhone"
                          type="tel"
                          placeholder="+62 812 3456 7890"
                          class="custom-text-input"
                        />
                      </div>

                      <div class="field-item">
                        <label class="field-label" for="contact-company">
                          Company / Organization / URL <span class="optional-tag">(Optional)</span>
                        </label>
                        <input
                          id="contact-company"
                          v-model="formCompany"
                          type="text"
                          placeholder="e.g. Acme Corp or acme.com"
                          class="custom-text-input"
                        />
                      </div>
                    </div>

                    <div class="field-item full-width-field mt-4">
                      <label class="field-label" for="contact-notes">
                        Tell us about the project, the primary challenge, or the rough idea <span class="required-star">*</span>
                      </label>
                      <textarea
                        id="contact-notes"
                        v-model="formMessage"
                        rows="4"
                        required
                        placeholder="Briefly describe what you are looking to build or optimize. Mention key goals, current performance bottlenecks, or specific references if you have them."
                        class="custom-textarea"
                      ></textarea>
                    </div>
                  </div>
                </Transition>
              </div>

              <!-- Phase Actions Footer Bar -->
              <div class="phase-actions-footer">
                <div class="phase-nav-left">
                  <button
                    v-if="currentPhase > 1"
                    type="button"
                    class="phase-prev-btn"
                    @click="prevPhase"
                  >
                    <span aria-hidden="true">←</span>
                    <span>Back to Phase 0{{ currentPhase - 1 }}</span>
                  </button>
                </div>

                <div class="phase-nav-right">
                  <button
                    v-if="currentPhase < 4"
                    type="button"
                    class="phase-next-btn"
                    :disabled="!canProceedToNext"
                    @click="nextPhase"
                  >
                    <span>Continue to Phase 0{{ currentPhase + 1 }}</span>
                    <span class="next-arrow" aria-hidden="true">→</span>
                  </button>

                  <template v-else>
                    <AppButton
                      type="submit"
                      variant="solid"
                      size="lg"
                      :loading="isSubmitting"
                      id="submit-intake-btn"
                    >
                      Send Project Inquiry
                    </AppButton>

                    <AppButton
                      :href="whatsappLink"
                      variant="outline"
                      size="lg"
                      target="_blank"
                      id="whatsapp-dispatch-btn"
                      title="Generate a prefilled WhatsApp message with this brief"
                    >
                      <template #leading>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.78 14.04c-.24.68-1.39 1.3-1.92 1.38-.5.08-1.14.11-3.69-.93-3.07-1.25-5.06-4.38-5.21-4.58-.15-.2-1.24-1.65-1.24-3.15 0-1.5 1.15-2.24 1.56-2.55.41-.31.9-.39 1.2-.39.3 0 .61.01.87.02.28.01.65-.11 1.01.77.38.92 1.29 3.15 1.41 3.38.11.23.19.5.04.8-.15.3-.23.49-.45.75-.23.26-.48.58-.69.78-.23.23-.47.48-.2.94.27.46 1.21 1.99 2.59 3.22 1.78 1.58 3.27 2.07 3.74 2.3.46.23.74.19 1.01-.12.27-.31 1.16-1.35 1.47-1.81.31-.46.61-.39 1.03-.23.41.15 2.65 1.25 3.1 1.48.46.23.77.34.88.53.11.2.11 1.13-.13 1.81z"/>
                        </svg>
                      </template>
                      Compose via WhatsApp
                    </AppButton>
                  </template>
                </div>
              </div>

              <div class="form-privacy-note mt-4">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="privacy-lock-svg" aria-hidden="true">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Direct to founder & engineering lead. Strictly confidential. Response within 24 hours.</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 3. FOUR DIRECT CHANNELS & TELEMETRY (Light Architectural Band)          -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="contact-channels-section" aria-label="Direct Communication Channels">
      <div class="contact-container container-light">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row channels-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag">
              Direct Channels
            </div>
            <div class="rail-pill">
              Fast Access Lines
            </div>
          </aside>

          <!-- Right Main Grid -->
          <div class="band-main main-light">
            <div class="channels-grid">
              <div v-for="(ch, idx) in contactChannels" :key="ch.title" class="channel-card">
                <div class="channel-card-top">
                  <span class="channel-index">0{{ idx + 1 }} / CHANNEL</span>
                  <h3 class="channel-title">{{ ch.title }}</h3>
                </div>

                <p class="channel-detail">
                  <a
                    :href="ch.href"
                    :target="ch.external ? '_blank' : '_self'"
                    :rel="ch.external ? 'noopener noreferrer' : undefined"
                    class="channel-link"
                  >
                    {{ ch.detail }}
                  </a>
                </p>

                <p class="channel-note">{{ ch.note }}</p>

                <div class="channel-action-row">
                  <button
                    v-if="ch.isCopy"
                    type="button"
                    class="channel-copy-btn"
                    @click="copyToClipboard(ch.detail)"
                  >
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                    <span>{{ copiedEmail ? 'Copied' : ch.action }}</span>
                  </button>
                  <AppButton
                    v-else
                    :href="ch.href"
                    variant="outline"
                    size="sm"
                    :target="ch.external ? '_blank' : undefined"
                  >
                    {{ ch.action }}
                  </AppButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 4. INTAKE PROTOCOL: WHAT HAPPENS NEXT                                   -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="contact-protocol-section" aria-label="Our 4-Stage Intake Protocol">
      <div class="contact-container container-light">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row protocol-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag">
              Our Protocol
            </div>
            <div class="rail-pill">
              Intake Roadmap
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main main-light">
            <div class="protocol-header">
              <h2 class="protocol-section-title">What Happens After You Reach Out?</h2>
              <p class="protocol-section-desc">
                We respect your time. Here is our straightforward 4-stage onboarding protocol from first contact to production delivery.
              </p>
            </div>

            <div class="protocol-steps-grid">
              <div v-for="step in protocolSteps" :key="step.num" class="protocol-card">
                <div class="protocol-card-head">
                  <span class="protocol-number">{{ step.num }}</span>
                  <span class="protocol-tag">{{ step.tag }}</span>
                </div>
                <h3 class="protocol-title">{{ step.title }}</h3>
                <p class="protocol-desc">{{ step.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 5. PROSPECTIVE CLIENT FAQS                                              -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <FaqAccordionSection
      tag="Inquiries FAQ"
      eyebrow="05 · DIRECT CLARITY"
      title="Common Questions Before Reaching Out"
      description="Everything you need to know about our availability, pricing models, and how we collaborate."
      ctaText="Start Inquiry"
      ctaHref="#inquiry-form"
      :items="clientFaqs"
    />
  </main>
</template>

<style scoped>
.contact-page-main {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

/* ── 1. Hero Section ──────────────────────────────────────────────────────── */
.contact-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .contact-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.hero-watermark {
  position: absolute;
  top: -120px;
  right: -100px;
  width: 500px;
  height: 500px;
  opacity: 0.04;
  color: #f8f5ec;
  pointer-events: none;
  z-index: 0;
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

.contact-container {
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
  color: #22c55e;
}

.rail-light .rail-tag {
  color: #07080b;
  font-weight: 700;
}

.rail-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.25);
  color: #22c55e;
  font-size: 0.72rem;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  letter-spacing: 0.06em;
  width: fit-content;
}

.studio-clock-card {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.clock-label {
  font-size: 0.65rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 0.08em;
}

.clock-status {
  font-size: 0.65rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.4);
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
  color: #eab308;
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
  color: #22c55e;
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
  margin-bottom: 2.5rem;
}

.quick-channels-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.quick-channel-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.65rem 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
}

.quick-card-left {
  display: flex;
  flex-direction: column;
}

.quick-card-label {
  font-size: 0.62rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.08em;
}

.quick-card-value {
  font-size: 0.85rem;
  font-weight: 600;
  color: #f8f5ec;
}

.quick-card-value:hover {
  color: #22c55e;
}

.quick-copy-button,
.quick-action-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.65rem;
  font-size: 0.72rem;
  font-family: var(--font-mono, monospace);
  background: rgba(255, 255, 255, 0.08);
  color: #f8f5ec;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 3px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.quick-copy-button:hover,
.quick-action-link:hover {
  background: #22c55e;
  color: #07080b;
  border-color: #22c55e;
}

.quick-telemetry-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
  margin-top: 0.85rem;
}

.telemetry-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.72rem;
  color: rgba(248, 245, 236, 0.65);
  letter-spacing: 0.04em;
}

.telemetry-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: #22c55e;
  box-shadow: 0 0 6px rgba(34, 197, 94, 0.5);
  flex-shrink: 0;
}

/* ── 2. Intake Section (Light Canvas) ─────────────────────────────────────── */
.contact-intake-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .contact-intake-section {
    padding: 0 1.5rem;
  }
}

.rail-sticky-info {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.rail-info-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #07080b;
}

.rail-info-desc {
  font-size: 0.85rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.7);
}

.rail-proof-box {
  padding: 1rem;
  background: rgba(7, 8, 11, 0.03);
  border: 1px solid rgba(7, 8, 11, 0.08);
  border-radius: 4px;
}

.proof-avatars {
  display: flex;
  margin-bottom: 0.65rem;
}

.avatar-circle {
  border-radius: 9999px;
  border: 2px solid #f8f5ec;
  margin-left: -8px;
}

.avatar-circle:first-child {
  margin-left: 0;
}

.proof-text {
  font-size: 0.75rem;
  line-height: 1.4;
  color: rgba(7, 8, 11, 0.8);
  font-weight: 500;
}

.rail-guarantee-note {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: rgba(7, 8, 11, 0.65);
}

.guarantee-check-svg {
  color: #22c55e;
  flex-shrink: 0;
  margin-top: 2px;
}

.form-header-wrap {
  margin-bottom: 2.5rem;
}

.form-section-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.form-section-subtitle {
  font-size: 1rem;
  color: rgba(7, 8, 11, 0.7);
  max-width: 720px;
}

.form-alert-banner {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 6px;
  color: #166534;
}

.alert-icon {
  font-size: 1.5rem;
  font-weight: 700;
}

.alert-heading {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.alert-text {
  font-size: 0.9rem;
  line-height: 1.5;
}

/* ── Architectural Stepper Header (Clean, Minimalist, No Excessive Badges) ─── */
.phase-stepper-header {
  border-bottom: 1px solid rgba(7, 8, 11, 0.1);
  padding-bottom: 1.5rem;
  margin-bottom: 2.25rem;
}

.stepper-meta-bar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 0.85rem;
}

.stepper-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.stepper-phase-tag {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #16a34a;
}

.stepper-current-heading {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.2rem, 2.2vw, 1.5rem);
  font-weight: 700;
  color: #07080b;
  margin: 0;
  line-height: 1.2;
}

.stepper-ratio-text {
  font-size: 0.85rem;
  font-weight: 700;
  color: rgba(7, 8, 11, 0.4);
}

.stepper-hairline-track {
  width: 100%;
  height: 2px;
  background: rgba(7, 8, 11, 0.08);
  position: relative;
  overflow: hidden;
  margin-bottom: 1.25rem;
}

.stepper-hairline-fill {
  height: 100%;
  background: #07080b;
  transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.stepper-stations {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.station-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  color: rgba(7, 8, 11, 0.4);
}

.station-link:hover {
  color: #07080b;
}

.station-link.is-active {
  color: #07080b;
  border-bottom-color: #07080b;
}

.station-link.is-completed {
  color: rgba(7, 8, 11, 0.75);
  border-bottom-color: rgba(34, 197, 94, 0.5);
}

.station-index {
  font-size: 0.75rem;
  font-weight: 700;
}

.station-name {
  font-size: 0.82rem;
  font-weight: 600;
  display: none;
}

@media (min-width: 640px) {
  .station-name {
    display: inline;
  }
}

.station-check {
  color: #16a34a;
  font-size: 0.8rem;
  font-weight: 900;
  margin-left: auto;
}

/* ── Phase Intro Row ───────────────────────────────────────────────────────── */
.phase-intro-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.75rem;
}

.phase-question-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.35rem;
  line-height: 1.25;
}

.phase-question-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.65);
  max-width: 680px;
  margin: 0;
}

.phase-selected-counter {
  font-size: 0.75rem;
  font-weight: 700;
  color: #07080b;
  background: rgba(7, 8, 11, 0.06);
  padding: 0.35rem 0.75rem;
  border-radius: 3px;
  white-space: nowrap;
}

/* ── High-Conviction Question Cards (Phase 1: Capabilities) ─────────────────── */
.capabilities-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .capabilities-cards-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.capability-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.35rem 1.4rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  text-align: left;
}

.capability-card:hover {
  border-color: #07080b;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(7, 8, 11, 0.06);
}

.capability-card.is-selected {
  background: #07080b;
  color: #f8f5ec;
  border-color: #07080b;
  box-shadow: 0 8px 28px rgba(7, 8, 11, 0.18);
  transform: translateY(-2px);
}

.card-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
}

.card-discipline-code {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(7, 8, 11, 0.5);
  transition: color 0.2s ease;
}

.capability-card.is-selected .card-discipline-code,
.timeline-card.is-selected .card-discipline-code,
.budget-card.is-selected .card-discipline-code {
  color: rgba(248, 245, 236, 0.6);
}

.card-check-box {
  width: 20px;
  height: 20px;
  border: 1.5px solid rgba(7, 8, 11, 0.25);
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.capability-card.is-selected .card-check-box {
  background: #22c55e;
  border-color: #22c55e;
}

.check-mark {
  color: #07080b;
  font-weight: 900;
  font-size: 0.85rem;
  line-height: 1;
}

.card-main-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.35;
  color: #07080b;
  margin: 0 0 0.5rem 0;
  transition: color 0.2s ease;
}

.capability-card.is-selected .card-main-title {
  color: #f8f5ec;
}

.card-main-desc {
  font-size: 0.84rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.68);
  margin: 0 0 1.25rem 0;
  transition: color 0.2s ease;
}

.capability-card.is-selected .card-main-desc,
.timeline-card.is-selected .card-main-desc,
.budget-card.is-selected .card-main-desc {
  color: rgba(248, 245, 236, 0.72);
}

.card-standard-row {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  margin-bottom: 0.85rem;
  padding: 0.4rem 0.6rem;
  background: rgba(7, 8, 11, 0.03);
  border-left: 2px solid #22c55e;
  border-radius: 0 3px 3px 0;
  transition: all 0.2s ease;
}

.capability-card.is-selected .card-standard-row {
  background: rgba(248, 245, 236, 0.06);
  border-left-color: #22c55e;
}

.standard-bullet {
  color: #22c55e;
  font-size: 0.72rem;
}

.standard-text {
  font-size: 0.7rem;
  color: rgba(7, 8, 11, 0.78);
  line-height: 1.4;
  letter-spacing: 0.02em;
  font-weight: 600;
  transition: color 0.2s ease;
}

.capability-card.is-selected .standard-text {
  color: rgba(248, 245, 236, 0.88);
}

.check-mark-svg {
  color: #07080b;
}

.station-check-svg {
  color: #22c55e;
  margin-left: auto;
}

.privacy-lock-svg {
  color: rgba(7, 8, 11, 0.45);
  flex-shrink: 0;
}

.card-spec-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(7, 8, 11, 0.08);
  transition: border-color 0.2s ease;
}

.capability-card.is-selected .card-spec-tags {
  border-top-color: rgba(248, 245, 236, 0.12);
}

.spec-tag {
  font-size: 0.68rem;
  padding: 0.2rem 0.5rem;
  background: rgba(7, 8, 11, 0.04);
  color: rgba(7, 8, 11, 0.8);
  border-radius: 2px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.capability-card.is-selected .spec-tag {
  background: rgba(248, 245, 236, 0.1);
  color: rgba(248, 245, 236, 0.85);
}

/* ── High-Conviction Question Cards (Phase 2: Timeline) ────────────────────── */
.timeline-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .timeline-cards-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.timeline-card {
  display: flex;
  flex-direction: column;
  padding: 1.35rem 1.4rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  text-align: left;
}

.timeline-card:hover {
  border-color: #07080b;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(7, 8, 11, 0.06);
}

.timeline-card.is-selected {
  background: #07080b;
  color: #f8f5ec;
  border-color: #07080b;
  box-shadow: 0 8px 28px rgba(7, 8, 11, 0.18);
  transform: translateY(-2px);
}

.card-radio-circle {
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  border: 1.5px solid rgba(7, 8, 11, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.timeline-card.is-selected .card-radio-circle,
.budget-card.is-selected .card-radio-circle {
  border-color: #22c55e;
}

.radio-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: #22c55e;
}

.timeline-window-row {
  margin-bottom: 0.5rem;
}

.timeline-window-val {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.4rem;
  font-weight: 700;
  color: #07080b;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.timeline-card.is-selected .timeline-window-val {
  color: #f8f5ec;
}

.card-commitment-row,
.card-scope-row {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid rgba(7, 8, 11, 0.08);
  transition: border-color 0.2s ease;
}

.timeline-card.is-selected .card-commitment-row,
.budget-card.is-selected .card-scope-row {
  border-top-color: rgba(248, 245, 236, 0.12);
}

.commitment-bullet,
.scope-bullet {
  color: #16a34a;
  font-size: 0.75rem;
}

.commitment-text,
.scope-text {
  font-size: 0.72rem;
  color: rgba(7, 8, 11, 0.6);
  line-height: 1.4;
  transition: color 0.2s ease;
}

.timeline-card.is-selected .commitment-text,
.budget-card.is-selected .scope-text {
  color: rgba(248, 245, 236, 0.75);
}

/* ── High-Conviction Question Cards (Phase 3: Budget) ──────────────────────── */
.budget-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .budget-cards-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.budget-card {
  display: flex;
  flex-direction: column;
  padding: 1.35rem 1.4rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  text-align: left;
}

.budget-card:hover {
  border-color: #07080b;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(7, 8, 11, 0.06);
}

.budget-card.is-selected {
  background: #07080b;
  color: #f8f5ec;
  border-color: #07080b;
  box-shadow: 0 8px 28px rgba(7, 8, 11, 0.18);
  transform: translateY(-2px);
}

.budget-bracket-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.budget-bracket-val {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.3rem;
  font-weight: 700;
  color: #07080b;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.budget-card.is-selected .budget-bracket-val {
  color: #f8f5ec;
}

.budget-local-val {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(7, 8, 11, 0.5);
  transition: color 0.2s ease;
}

.budget-card.is-selected .budget-local-val {
  color: rgba(248, 245, 236, 0.6);
}

/* ── Phase 4: Clean Architectural Blueprint Summary Table ──────────────────── */
.blueprint-summary-table {
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 1.75rem;
}

.summary-table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  background: rgba(7, 8, 11, 0.03);
  border-bottom: 1px solid rgba(7, 8, 11, 0.08);
}

.summary-rows-wrap {
  display: flex;
  flex-direction: column;
}

.summary-data-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  border-bottom: 1px solid rgba(7, 8, 11, 0.06);
}

.summary-data-row:last-child {
  border-bottom: none;
}

.summary-data-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: rgba(7, 8, 11, 0.5);
  width: 100px;
  flex-shrink: 0;
  text-transform: uppercase;
}

.summary-data-content {
  flex: 1;
}

.summary-tags-cluster {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.summary-tag {
  font-size: 0.75rem;
  padding: 0.2rem 0.55rem;
  background: rgba(7, 8, 11, 0.06);
  color: #07080b;
  border-radius: 2px;
  font-weight: 600;
}

.summary-data-val {
  flex: 1;
  font-size: 0.88rem;
  font-weight: 600;
  color: #07080b;
}

.summary-change-link {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #16a34a;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.2rem 0.4rem;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.15s ease;
}

.summary-change-link:hover {
  color: #15803d;
}

/* ── Phase Transitions & Content Container ─────────────────────────────────── */
.phase-content-container {
  min-height: 280px;
}

.phase-view-block {
  animation: phaseFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes phaseFadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.phase-slide-enter-active,
.phase-slide-leave-active {
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.phase-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.phase-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* ── Phase Inputs & Actions ────────────────────────────────────────────────── */
.input-fields-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .input-fields-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.field-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #07080b;
}

.required-star {
  color: #ef4444;
}

.optional-tag {
  font-size: 0.7rem;
  color: rgba(7, 8, 11, 0.45);
  font-weight: 400;
}

.custom-text-input,
.custom-textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.15);
  border-radius: 4px;
  font-size: 0.9rem;
  color: #07080b;
  transition: border-color 0.2s ease;
}

.custom-text-input:focus,
.custom-textarea:focus {
  outline: none;
  border-color: #07080b;
  box-shadow: 0 0 0 1px #07080b;
}

/* ── Phase Actions Footer Bar ──────────────────────────────────────────────── */
.phase-actions-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.75rem;
  margin-top: 1.75rem;
  border-top: 1px solid rgba(7, 8, 11, 0.1);
}

.phase-nav-left {
  flex: 1;
}

.phase-nav-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.phase-prev-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.15rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.15);
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #07080b;
  cursor: pointer;
  transition: all 0.2s ease;
}

.phase-prev-btn:hover {
  background: rgba(7, 8, 11, 0.04);
  border-color: #07080b;
}

.phase-next-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 1.5rem;
  background: #07080b;
  color: #f8f5ec;
  border: 1px solid #07080b;
  border-radius: 4px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 14px rgba(7, 8, 11, 0.15);
}

.phase-next-btn:hover:not(:disabled) {
  background: #1c1d22;
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(7, 8, 11, 0.25);
}

.phase-next-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
}

.next-arrow {
  transition: transform 0.2s ease;
}

.phase-next-btn:hover:not(:disabled) .next-arrow {
  transform: translateX(3px);
}

.form-privacy-note {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  color: rgba(7, 8, 11, 0.55);
}

/* ── 3. Direct Channels Section ───────────────────────────────────────────── */
.contact-channels-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .contact-channels-section {
    padding: 0 1.5rem;
  }
}

.rail-pill {
  font-size: 0.75rem;
  font-family: var(--font-mono, monospace);
  color: rgba(7, 8, 11, 0.5);
}

.channels-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .channels-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.channel-card {
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.channel-index {
  font-size: 0.65rem;
  font-family: var(--font-mono, monospace);
  color: rgba(7, 8, 11, 0.4);
  letter-spacing: 0.08em;
}

.channel-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #07080b;
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
}

.channel-detail {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.channel-link {
  color: #07080b;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.channel-link:hover {
  color: #16a34a;
}

.channel-note {
  font-size: 0.8rem;
  line-height: 1.5;
  color: rgba(7, 8, 11, 0.65);
  margin-bottom: 1.5rem;
}

.channel-action-row {
  display: flex;
  align-items: center;
}

.channel-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.75rem;
  font-size: 0.75rem;
  font-family: var(--font-mono, monospace);
  background: #f4f4f5;
  color: #07080b;
  border: 1px solid rgba(7, 8, 11, 0.15);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.channel-copy-btn:hover {
  background: #07080b;
  color: #f8f5ec;
}

/* ── 4. Protocol Section ──────────────────────────────────────────────────── */
.contact-protocol-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .contact-protocol-section {
    padding: 0 1.5rem;
  }
}

.protocol-header {
  margin-bottom: 2rem;
}

.protocol-section-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.5rem;
}

.protocol-section-desc {
  font-size: 0.95rem;
  color: rgba(7, 8, 11, 0.7);
  max-width: 700px;
}

.protocol-steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .protocol-steps-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.protocol-card {
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 4px;
}

.protocol-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.protocol-number {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.5rem;
  font-weight: 800;
  color: #07080b;
}

.protocol-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  background: #f4f4f5;
  border-radius: 3px;
  color: rgba(7, 8, 11, 0.7);
}

.protocol-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.1rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.5rem;
}

.protocol-desc {
  font-size: 0.85rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.7);
}
</style>
