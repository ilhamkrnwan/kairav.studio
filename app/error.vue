<script setup lang="ts">
import type { NuxtError } from '#app'
import AppButton from '~/components/common/AppButton.vue'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()

useHead({
  title: `${props.error.statusCode || 404} — Coordinate Error · Kairav Studio`
})

const handleClearError = () => {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-wrapper">
    <!-- Background Image with Overlay -->
    <div class="error-bg" aria-hidden="true">
      <img
        class="error-bg-image"
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=2200&h=1400&fit=crop&q=82"
        alt=""
        width="2200"
        height="1400"
      />
      <div class="error-bg-overlay"></div>
    </div>

    <!-- Minimal Header -->
    <header class="error-header">
      <NuxtLink to="/" class="error-logo" aria-label="Kairav Studio Home">
        <span class="error-logo__name">KAIRAV</span>
        <span class="error-logo__studio">STUDIO</span>
      </NuxtLink>
    </header>

    <!-- Centered Error Message -->
    <main class="error-main">
      <div class="error-content">
        <span class="error-label">Coordinate Error · {{ error.statusCode || 404 }}</span>
        
        <h1 class="error-title">
          COORDINATE <span class="text-accent text-[#b6ff5c]">NOT</span> FOUND.
        </h1>

        <p class="error-copy">
          {{ error.statusMessage || 'The coordinate you have entered does not exist in the studio mapping database. The project note may be private, or the link has moved.' }}
        </p>

        <div class="error-actions">
          <AppButton
            variant="lime"
            size="lg"
            @click="handleClearError"
          >
            Return to Studio Home
          </AppButton>
          <AppButton
            to="/works"
            variant="outline"
            size="lg"
          >
            Explore Works
          </AppButton>
        </div>
      </div>
    </main>

    <!-- Minimal Footer -->
    <footer class="error-footer">
      <span class="error-coords">We gonna back ASAP</span>
      <span class="error-copyright">© {{ new Date().getFullYear() }} KAIRAV STUDIO</span>
    </footer>
  </div>
</template>

<style scoped>
.error-wrapper {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #07080b;
  color: #f8f5ec;
  overflow: hidden;
}

.error-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.error-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.15;
  filter: grayscale(100%) contrast(1.2);
}

.error-bg-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(7, 8, 11, 0.7) 0%, rgba(7, 8, 11, 0.98) 100%);
}

.error-header {
  position: relative;
  z-index: 10;
  padding: 2rem 2.5rem;
}

.error-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-heading, sans-serif);
  font-weight: 800;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  color: #f8f5ec;
  text-decoration: none;
}

.error-logo__studio {
  color: #b6ff5c;
}

.error-main {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
}

.error-content {
  max-width: 680px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.error-label {
  display: inline-block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #b6ff5c;
  margin-bottom: 1.25rem;
}

.error-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 1.5rem;
}

.error-copy {
  font-size: 1.1rem;
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 2.5rem;
}

.error-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.error-footer {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.4);
  letter-spacing: 0.08em;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
</style>
