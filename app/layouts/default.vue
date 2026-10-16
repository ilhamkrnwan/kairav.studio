<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import Header from '~/components/layout/Header.vue'
import Footer from '~/components/layout/Footer.vue'
import FloatingActionDock from '~/components/common/FloatingActionDock.vue'
import KineticCursor from '~/components/common/KineticCursor.vue'
import { initSiteAnimations, destroySiteAnimations } from '~/utils/animations'

const route = useRoute()

onMounted(() => {
  initSiteAnimations()
})

onBeforeUnmount(() => {
  destroySiteAnimations()
})

// Re-init animations on page navigation with proper lifecycle teardown
watch(() => route.path, async () => {
  destroySiteAnimations()
  await nextTick()
  // Wait one animation frame so the new DOM is fully painted before GSAP queries
  requestAnimationFrame(() => {
    initSiteAnimations()
  })
})
</script>

<template>
  <div class="min-h-dvh bg-(--color-background) text-(--color-text)">
    <!-- Telemetry Laser Scroll Progress Bar (Top Edge) -->
    <div id="telemetry-scroll-progress" class="telemetry-laser-progress" aria-hidden="true" />

    <!-- Kinetic Magnetic Cursor Follower -->
    <KineticCursor />

    <Header />
    <slot />
    <Footer />
    <FloatingActionDock />
  </div>
</template>

<style scoped>
.telemetry-laser-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 0%;
  height: 2.5px;
  background: linear-gradient(90deg, #22c55e 0%, #38bdf8 100%);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.7), 0 0 4px rgba(34, 197, 94, 0.9);
  z-index: 99999;
  pointer-events: none;
  transform-origin: left center;
  will-change: width;
}
</style>
