<script setup lang="ts">
interface Props {
  variant?: 'obsidian' | 'ivory'
}

withDefaults(defineProps<Props>(), {
  variant: 'obsidian'
})

const telemetryItems = [
  'SUB-100MS TIME-TO-FIRST-BYTE',
  '100% INTELLECTUAL PROPERTY TRANSFER',
  'GSAP KINETIC CHOREOGRAPHY CORE',
  'LENIS INERTIAL SCROLL ENGINE',
  'ZERO TECHNICAL DEBT ARCHITECTURE',
  'YOGYAKARTA × GLOBAL DELIVERY',
  'GPU COMPOSITED 60FPS ANIMATIONS',
  'SEMANTIC GEO/AEO SEARCH ARCHITECTURE'
]
</script>

<template>
  <div
    class="telemetry-ticker-bar"
    :class="variant === 'ivory' ? 'ticker--ivory' : 'ticker--obsidian'"
    aria-label="Engineering metrics ticker"
  >
    <div class="ticker-viewport">
      <div class="ticker-track">
        <template v-for="n in 3" :key="n">
          <div
            v-for="(item, idx) in telemetryItems"
            :key="`${n}-${idx}`"
            class="ticker-item"
          >
            <span class="ticker-prefix" aria-hidden="true">//</span>
            <span class="ticker-label">{{ item }}</span>
            <span class="ticker-bullet" aria-hidden="true">■</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.telemetry-ticker-bar {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 0.75rem 0;
  user-select: none;
  z-index: 5;
}

.ticker--obsidian {
  background-color: #07080b;
  color: #f8f5ec;
}

.ticker--ivory {
  background-color: #f3f4ef;
  color: #071415;
  border-color: rgba(7, 20, 21, 0.1);
}

.ticker-viewport {
  width: 100%;
  overflow: hidden;
  display: flex;
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 40px,
    black calc(100% - 40px),
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 40px,
    black calc(100% - 40px),
    transparent 100%
  );
}

.ticker-track {
  display: flex;
  flex-direction: row;
  width: max-content;
  will-change: transform;
  animation: telemetryMarquee 38s linear infinite;
}

.ticker-viewport:hover .ticker-track {
  animation-play-state: paused;
}

.ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0 1.25rem;
  white-space: nowrap;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.ticker--obsidian .ticker-prefix {
  color: rgba(255, 255, 255, 0.4);
}

.ticker--obsidian .ticker-label {
  color: rgba(248, 245, 236, 0.85);
  transition: color 0.2s ease;
}

.ticker--obsidian .ticker-bullet {
  color: #22c55e;
  font-size: 0.5rem;
}

.ticker--obsidian .ticker-item:hover .ticker-label {
  color: #ffffff;
}

.ticker--ivory .ticker-prefix {
  color: rgba(7, 20, 21, 0.35);
}

.ticker--ivory .ticker-label {
  color: #071415;
}

.ticker--ivory .ticker-bullet {
  color: #22c55e;
  font-size: 0.5rem;
}

@keyframes telemetryMarquee {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-33.333%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none;
  }
}
</style>
