<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const { locale, locales, t } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const { isDockOpen, toggleDock } = useFloatingDock()

const isMenuOpen = ref(false)
const isScrolled = ref(false)
const isDarkHero = ref(false)
const isLangOpen = ref(false)

const navItems = computed(() => [
  { href: '/works', label: t('Work') },
  { href: '/services', label: t('Services') },
  { href: '/tools', label: t('Tools') },
  { href: '/insights', label: t('Insights') },
  { href: '/about', label: t('About') },
  { href: '/teams', label: t('Teams') },
  { href: '/contact', label: t('Contact') }
])

const currentPath = computed(() => route.path.replace(/\/$/, '') || '/')

const isActive = (href: string) => {
  const localized = localePath(href).replace(/\/$/, '') || '/'
  if (href === '/') return currentPath.value === localized
  return currentPath.value === localized || currentPath.value.startsWith(`${localized}/`)
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('site-menu-open', isMenuOpen.value)
  }
}

const closeMenu = () => {
  isMenuOpen.value = false
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('site-menu-open')
  }
}

let heroObserver: IntersectionObserver | null = null
let scrollHandler: (() => void) | null = null
let keydownHandler: ((e: KeyboardEvent) => void) | null = null
let clickOutsideHandler: ((e: MouseEvent) => void) | null = null

onMounted(() => {
  scrollHandler = () => {
    isScrolled.value = window.scrollY > 20
  }
  window.addEventListener('scroll', scrollHandler, { passive: true })
  scrollHandler()

  const darkHeroEl = document.querySelector('[data-hero-section], [data-works-hero], .works-hero-section, .hero-blueprint, .page-hero')
  if (darkHeroEl) {
    heroObserver = new IntersectionObserver(([entry]) => {
      if (entry) {
        isDarkHero.value = entry.isIntersecting
      }
    }, {
      rootMargin: '-20px 0px -70% 0px',
      threshold: 0
    })
    heroObserver.observe(darkHeroEl)
  } else {
    isDarkHero.value = route.path.includes('/work')
  }

  keydownHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeMenu()
      isLangOpen.value = false
    }
  }
  document.addEventListener('keydown', keydownHandler)

  clickOutsideHandler = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (!target.closest('[data-lang-dropdown]')) {
      isLangOpen.value = false
    }
  }
  document.addEventListener('click', clickOutsideHandler)
})

onBeforeUnmount(() => {
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
  if (keydownHandler) document.removeEventListener('keydown', keydownHandler)
  if (clickOutsideHandler) document.removeEventListener('click', clickOutsideHandler)
  heroObserver?.disconnect()
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('site-menu-open')
  }
})

watch(() => route.path, () => {
  closeMenu()
  isLangOpen.value = false
})
</script>

<template>
  <header
    class="site-header"
    :class="{
      'is-menu-open': isMenuOpen,
      'is-scrolled': isScrolled,
      'is-dark-hero': isDarkHero
    }"
    data-site-header
  >
    <div class="site-topbar">
      <NuxtLink :to="localePath('/')" class="site-logo" aria-label="Kairav Studio home">
        <img src="/logo-mark.avif" alt="" class="site-logo__mark" width="30" height="30" />
        <span class="site-logo__text">
          <span class="site-logo__name">KAIRAV</span><span class="site-logo__studio">.studio</span>
        </span>
      </NuxtLink>

      <div class="site-actions" aria-label="Site actions">
        <button
          class="site-menu-toggle"
          type="button"
          aria-controls="site-menu"
          :aria-expanded="isMenuOpen"
          data-menu-toggle
          @click="toggleMenu"
        >
          <span class="sr-only">{{ t('Menu') }}</span>
          <span class="site-menu-toggle__line" />
          <span class="site-menu-toggle__line" />
          <span class="site-menu-toggle__line" />
          <span class="site-rail-tooltip">{{ t('Menu') }}</span>
        </button>

        <button
          class="site-icon-link site-dock-toggle"
          :class="{ 'is-active': isDockOpen }"
          type="button"
          :aria-label="t('Start a Project')"
          :aria-expanded="isDockOpen"
          aria-controls="floating-action-dock"
          data-dock-toggle
          @click.stop="toggleDock"
        >
          <svg class="dock-toggle-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span class="site-rail-tooltip">{{ t('Start a Project') }}</span>
        </button>

        <a class="site-icon-link site-email-link" href="mailto:info@kairavstudio.com" :aria-label="t('Email Kairav Studio')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span class="site-rail-tooltip">Email</span>
        </a>

        <div
          class="site-lang-dropdown site-lang-dropdown--rail"
          :class="{ 'is-open': isLangOpen }"
          data-lang-dropdown
        >
          <button
            class="site-lang-trigger"
            type="button"
            aria-haspopup="listbox"
            :aria-expanded="isLangOpen"
            data-lang-trigger
            @click.stop="isLangOpen = !isLangOpen"
          >
            {{ locale.toUpperCase() }}
            <span class="site-rail-tooltip">{{ t('Language') }}</span>
          </button>
          <div class="site-lang-menu">
            <NuxtLink
              v-for="l in (locales as any[])"
              :key="l.code"
              :to="switchLocalePath(l.code)"
              class="site-lang-option"
              :class="{ 'is-active': l.code === locale }"
              @click="isLangOpen = false"
            >
              {{ l.code.toUpperCase() }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <NuxtLink class="site-announcement" :to="localePath('/contact')">
      <span>{{ t('Premium websites, fast builds, SEO/GEO-ready systems.') }}</span>
      <span>{{ t('Premium websites, fast builds, SEO/GEO-ready systems.') }}</span>
      <span>{{ t('Premium websites, fast builds, SEO/GEO-ready systems.') }}</span>
    </NuxtLink>

    <div
      class="site-menu-backdrop"
      data-menu-backdrop
      @click="closeMenu"
    />

    <nav
      id="site-menu"
      class="site-menu"
      aria-label="Primary navigation"
      :aria-hidden="!isMenuOpen"
      data-menu-panel
    >
      <div class="site-menu__main">
        <div class="site-menu__head">
          <p class="site-menu__eyebrow">{{ t('Navigate') }}</p>
          <div
            class="site-lang-dropdown site-lang-dropdown--drawer"
            :class="{ 'is-open': isLangOpen }"
            data-lang-dropdown
          >
            <button
              class="site-lang-trigger"
              type="button"
              aria-haspopup="listbox"
              :aria-expanded="isLangOpen"
              data-lang-trigger
              @click.stop="isLangOpen = !isLangOpen"
            >
              {{ locale.toUpperCase() }}
            </button>
            <div class="site-lang-menu">
              <NuxtLink
                v-for="l in (locales as any[])"
                :key="l.code"
                :to="switchLocalePath(l.code)"
                class="site-lang-option"
                :class="{ 'is-active': l.code === locale }"
                @click="isLangOpen = false"
              >
                {{ l.code.toUpperCase() }}
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="site-menu__primary">
          <NuxtLink
            v-for="item in navItems"
            :key="item.href"
            :to="localePath(item.href)"
            :class="{ 'is-active': isActive(item.href) }"
            @click="closeMenu"
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>

      <div class="site-menu__secondary">
        <NuxtLink :to="localePath('/contact')" @click="closeMenu">{{ t('Start a Project') }}</NuxtLink>
        <a href="mailto:info@kairavstudio.com">info@kairavstudio.com</a>
        <a href="https://github.com/kairavstudio" target="_blank" rel="noopener noreferrer">{{ t('GitHub') }}</a>
      </div>
    </nav>
  </header>
</template>
