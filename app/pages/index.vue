<script setup lang="ts">
import Hero from '~/components/sections/Hero.vue'
import WhyChooseSection from '~/components/sections/WhyChooseSection.vue'
import ServicesNumbersSection from '~/components/sections/ServicesNumbersSection.vue'
import AboutTimelineAwardsSection from '~/components/sections/AboutTimelineAwardsSection.vue'
import ProjectsShowcaseSection from '~/components/sections/ProjectsShowcaseSection.vue'
import TestimonialsCompaniesSection from '~/components/sections/TestimonialsCompaniesSection.vue'
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'

const { setPageSeo, setFaqSchema } = useSeoSchema()

setPageSeo({
  title: 'High-Velocity Websites & Digital Systems',
  description: 'Kairav Studio builds modern brand websites, sub-100ms TTFB web systems, SEO/GEO-ready content architecture, and scalable digital solutions in Yogyakarta.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

setFaqSchema([
  {
    question: 'What makes Kairav Studio different from typical digital agencies?',
    answer: 'We operate as an engineering-first collective with senior architects, delivering verified sub-100ms TTFB, 100% intellectual property transfer, and zero technical debt. We do not sell vague hours or outsource to juniors.'
  },
  {
    question: 'How fast can a new website or system be launched?',
    answer: 'Standard flagship websites and MVPs launch within 2 to 4 weeks with full CI/CD deployment, semantic SEO/GEO optimization, and strict QA testing.'
  },
  {
    question: 'Do we own the source code and infrastructure?',
    answer: 'Yes, 100%. Clients receive full ownership of Git repositories, deployment configurations, and data assets with zero vendor lock-in.'
  }
])
</script>

<template>
  <main>
    <!-- ── 1. Hero ─────────────────────────────────────────────────────── -->
    <Hero />

    <!-- ── 2. Why Choose Us / Strategy & Approach ──────────────────────── -->
    <WhyChooseSection />

    <!-- ── 3. Services & Our Numbers ───────────────────────────────────── -->
    <ServicesNumbersSection />

    <!-- ── 4. About Us, Founder & Awards ───────────────────────────────── -->
    <AboutTimelineAwardsSection />

    <!-- ── 5. Our Projects & Featured Showcase ─────────────────────────── -->
    <ProjectsShowcaseSection />

    <!-- ── 6. Testimonials & Trusted Companies ─────────────────────────── -->
    <TestimonialsCompaniesSection />

    <!-- ── 7. Category FAQ Accordion ───────────────────────────────────── -->
    <FaqAccordionSection />
  </main>
</template>
