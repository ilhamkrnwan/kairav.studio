<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'

const cursorDotRef = ref<HTMLElement | null>(null)
const cursorRingRef = ref<HTMLElement | null>(null)
const cursorBadgeRef = ref<HTMLElement | null>(null)
const badgeText = ref('')
const isHovering = ref(false)
const hasBadge = ref(false)

let cleanup: (() => void) | null = null

onMounted(() => {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(pointer: coarse)').matches) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const dot = cursorDotRef.value
  const ring = cursorRingRef.value
  const badge = cursorBadgeRef.value
  if (!dot || !ring) return

  // Set initial offscreen coordinates
  gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 })

  // Hardware-accelerated quickTo setters (zero garbage collection allocations)
  const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' })
  const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' })
  const ringX = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' })
  const ringY = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' })

  let prevX = 0
  let prevY = 0
  let hasMoved = false

  const handleMouseMove = (e: MouseEvent) => {
    if (!hasMoved) {
      hasMoved = true
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
    }

    const mouseX = e.clientX
    const mouseY = e.clientY

    dotX(mouseX)
    dotY(mouseY)
    ringX(mouseX)
    ringY(mouseY)

    // Calculate velocity for subtle organic squash & stretch
    const deltaX = mouseX - prevX
    const deltaY = mouseY - prevY
    const speed = Math.hypot(deltaX, deltaY)
    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI)

    prevX = mouseX
    prevY = mouseY

    if (speed > 4 && !isHovering.value) {
      const stretch = Math.min(1.4, 1 + speed * 0.006)
      const squash = Math.max(0.7, 1 - speed * 0.004)
      gsap.to(ring, {
        scaleX: stretch,
        scaleY: squash,
        rotation: angle,
        duration: 0.15,
        ease: 'power1.out',
        overwrite: 'auto'
      })
    } else if (!isHovering.value) {
      gsap.to(ring, {
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto'
      })
    }
  }

  const handleMouseOver = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    const interactive = target.closest<HTMLElement>(
      'a, button, [data-magnetic], [data-cursor-expand], .accordion-trigger, .project-table-row'
    )

    if (interactive) {
      isHovering.value = true
      const customBadge = interactive.getAttribute('data-cursor-badge')
      if (customBadge) {
        hasBadge.value = true
        badgeText.value = customBadge
        gsap.to(ring, {
          width: 72,
          height: 72,
          borderRadius: 36,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: 'transparent',
          duration: 0.3,
          ease: 'power2.out'
        })
        gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2 })
      } else {
        hasBadge.value = false
        badgeText.value = ''
        gsap.to(ring, {
          scaleX: 1.6,
          scaleY: 1.6,
          rotation: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          duration: 0.25,
          ease: 'power2.out'
        })
        gsap.to(dot, { scale: 0.5, duration: 0.2 })
      }
    }
  }

  const handleMouseOut = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    const interactive = target.closest<HTMLElement>(
      'a, button, [data-magnetic], [data-cursor-expand], .accordion-trigger, .project-table-row'
    )

    if (interactive) {
      isHovering.value = false
      hasBadge.value = false
      badgeText.value = ''
      gsap.to(ring, {
        width: 34,
        height: 34,
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        borderRadius: 999,
        backgroundColor: 'transparent',
        borderColor: 'currentColor',
        duration: 0.3,
        ease: 'power2.out'
      })
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.2 })
    }
  }

  const handleMouseLeaveWindow = () => {
    gsap.to([dot, ring], { opacity: 0, duration: 0.3 })
  }

  const handleMouseEnterWindow = () => {
    gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
  }

  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  document.addEventListener('mouseover', handleMouseOver, { passive: true })
  document.addEventListener('mouseout', handleMouseOut, { passive: true })
  document.addEventListener('mouseleave', handleMouseLeaveWindow)
  document.addEventListener('mouseenter', handleMouseEnterWindow)

  cleanup = () => {
    window.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseover', handleMouseOver)
    document.removeEventListener('mouseout', handleMouseOut)
    document.removeEventListener('mouseleave', handleMouseLeaveWindow)
    document.removeEventListener('mouseenter', handleMouseEnterWindow)
  }
})

onBeforeUnmount(() => {
  cleanup?.()
})
</script>

<template>
  <div class="kinetic-cursor-host" aria-hidden="true">
    <!-- Center Precision Micro-Dot -->
    <div ref="cursorDotRef" class="kinetic-cursor-dot" />

    <!-- Inertial Elastic Follower Ring -->
    <div ref="cursorRingRef" class="kinetic-cursor-ring">
      <span v-if="hasBadge" class="cursor-badge-text">{{ badgeText }}</span>
    </div>
  </div>
</template>

<style scoped>
.kinetic-cursor-host {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 99999;
  mix-blend-mode: difference;
}

.kinetic-cursor-dot {
  position: fixed;
  top: 0;
  left: 0;
  width: 5px;
  height: 5px;
  background-color: #ffffff;
  border-radius: 50%;
  pointer-events: none;
  will-change: transform;
}

.kinetic-cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  border: 1.5px solid #ffffff;
  border-radius: 999px;
  pointer-events: none;
  will-change: transform, width, height, border-radius;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cursor-badge-text {
  font-family: var(--font-mono, monospace);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #07080b;
  user-select: none;
}

@media (pointer: coarse) {
  .kinetic-cursor-host {
    display: none !important;
  }
}
</style>
