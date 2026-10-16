---
name: kinetic-engineering-motion
description: >-
  Architect and implement bold, high-contrast, kinetic, and cinematic animations that remain buttery smooth (60fps) with zero AI slop. Use when creating high-impact visual interactions, luxury engineering UI, GSAP choreography, scroll-expand camera zooms, magnetic cursor physics, 3D mouse tilt, cybernetic telemetry node pipelines, and WebGL procedural grain shaders.
---

# Kinetic Engineering Motion — The Anti-AI-Slop Standard

A production-grade specification and blueprint for building **bold, high-velocity, prominent visual motion** that remains **buttery smooth (rock-solid 60fps)**, architecturally disciplined, and devoid of generic "AI slop".

---

## 1. What Defines "Anti-AI-Slop" Motion?

Typical AI-generated motion is lazy, repetitive, and cheap. Kinetic Engineering Motion replaces amateur tropes with mechanical rigor:

| ❌ Cheap "AI Slop" Tropes | ✅ Kinetic Engineering Standard |
| :--- | :--- |
| **Random Bouncy Physics**: Generic `bounce.out` or rubber-band springs that feel like cartoon toys. | **Decisive Mechanical Damping**: Crisp deceleration curves (`power3.out`, `expo.out`, `cubic-bezier(0.16, 1, 0.3, 1)`). Confident, aerospace-grade stop. |
| **Aimless CSS Keyframes**: Elements wobbling (`animation: float 3s infinite`) with zero user correlation. | **Reactive Telemetry & Physics**: Movement responds to pointer momentum (`gsap.quickTo`), scroll velocity, or real data flow. |
| **Layout Thrashing**: Animating `width`, `height`, `top`, `left`, `margin`, or CSS `filter: blur` causing jank and 24fps drops. | **Composite-Only GPU Pipeline**: Strictly `transform: translate3d(x, y, 0) scale() rotate()` and `opacity`. Zero reflows. Zero repaint cascades. |
| **All-At-Once Fading**: Everything on the page fading in simultaneously with 0.3s generic fades. | **Staggered Blueprint Choreography**: Telemetry bars first, left rail dossiers second, headlines third, interactive controls last. |
| **SPA Memory Leaks**: Listeners and tickers orphaned after navigating away in Nuxt/Next/Vue/React. | **Strict Context Lifecycle**: 100% scoped `gsap.context()` initialized on mount and cleaned up via `context.revert()` on teardown. |
| **Ignorance of Accessibility**: Motion forced on users who suffer from vestibular disorders. | **Mandatory `prefers-reduced-motion`**: Instant graceful fallback to static opacity or zero-transform state. |

---

## 2. The 6 Core Architectural Pillars

```
                     ┌────────────────────────────────────────┐
                     │     KINETIC ENGINEERING MOTION         │
                     │    Bold • High-Contrast • 60fps        │
                     └──────────────────┬─────────────────────┘
                                        │
     ┌──────────────────┬───────────────┴───────────────┬──────────────────┐
     ▼                  ▼                               ▼                  ▼
1. Scroll-Expand   2. Magnetic Pointer             3. 3D Spatial Tilt 4. Node Telemetry
   Camera Zoom        gsap.quickTo() Damping          Matrix Rotation    Animated SVG Flux
     │                  │                               │                  │
     ▼                  ▼                               ▼                  ▼
5. WebGL Fluid Shader (OGL)                        6. Composite-Only Lifecycle
   Throttled Procedural Noise                         Zero Layout Reflow & Teardown
```

Detailed guides for each pillar:
* [Performance & Lifecycle Rules](./references/performance-rules.md)
* [Scroll-Expand Camera Zoom Blueprint](./references/scroll-expand-pattern.md)
* [Cybernetic Telemetry & Node Flux](./references/telemetry-cybernetics.md)
* [Magnetic Cursor & 3D Spatial Tilt](./references/magnetic-3d-tilt.md)
* [WebGL/OGL Procedural Grain Shaders](./references/ogl-fluid-grain-shader.md)

---

## 3. Master Implementation Blueprint

### Step 1: DOM Markup & Hardware Layer Isolation

Always wrap animated elements in isolated layout containers so transforms do not affect sibling flow. Use `will-change` sparingly and dynamically:

```html
<!-- Video Frame / Interactive Stage with Scroll-Expand -->
<div class="hero-media-deck">
  <div class="scroll-expand-wrapper">
    <div class="hero-video-frame" data-scroll-expand>
      <div class="video-frame-border" aria-hidden="true"></div>
      
      <!-- Inner media with counter-zoom capability -->
      <img
        src="/images/hero-telemetry.avif"
        alt="Engineering Observability Console"
        class="video-thumbnail-img"
        loading="eager"
      />
      
      <!-- Magnetic Interactive Play/Action Anchor -->
      <button
        type="button"
        class="hero-play-button"
        data-magnetic
        aria-label="Inspect Telemetry Pipeline"
      >
        <span class="play-icon">▶</span>
      </button>
    </div>
  </div>
</div>
```

### Step 2: High-Performance CSS Scaffolding

Ensure 3D perspective and zero layout shifts:

```css
/* Container isolating 3D space */
.scroll-expand-wrapper {
  perspective: 1200px;
  will-change: transform;
  overflow: visible;
  display: flex;
  justify-content: center;
}

/* Master video / telemetry frame */
.hero-video-frame {
  position: relative;
  width: 100%;
  max-width: 1280px;
  transform-style: preserve-3d;
  backface-visibility: hidden;
  border: 1px solid rgba(182, 255, 92, 0.25);
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(182, 255, 92, 0.12);
  overflow: hidden;
}

/* Inner media prepared for counter-zoom parallax */
.video-thumbnail-img {
  width: 100%;
  height: auto;
  display: block;
  transform-origin: center center;
  will-change: transform;
}
```

### Step 3: GSAP Master Choreography Engine

This script handles the entrance, magnetic attraction, 3D tilt, and scroll-expand camera zoom:

```typescript
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let masterContext: gsap.Context | null = null;

export function initKineticMotion(scopeElement?: HTMLElement): void {
  // Always clean up previous listeners to prevent memory leaks in SPAs
  destroyKineticMotion();

  // Accessibility check: Exit immediately if user prefers reduced motion
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  masterContext = gsap.context(() => {
    // 1. Blueprint Staggered Entrance
    initStaggeredTelemetryEntrance();

    // 2. Scroll-Expand Camera Zoom (Vue-Bits Style)
    initScrollExpand();

    // 3. Magnetic Hover Physics via gsap.quickTo()
    initMagneticControls();

    // 4. 3D Spatial Mouse Tilt
    initSpatialMouseTilt();
  }, scopeElement);
}

export function destroyKineticMotion(): void {
  if (masterContext) {
    masterContext.revert();
    masterContext = null;
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}
```

---

## 4. The 4 Essential Kinetic Recipes

### Recipe A: The IMAX Scroll-Expand Camera Zoom
Transforms a compact rounded preview card (`scale: 0.70`, `border-radius: 32px`) into a full-width cinematic panel (`scale: 1.0`, `border-radius: 4px`), while counter-zooming the interior image (`scale: 1.35` -> `scale: 1.0`) to create intense camera depth:

```typescript
function initScrollExpand(): void {
  const deck = document.querySelector<HTMLElement>(".hero-media-deck");
  const frame = document.querySelector<HTMLElement>("[data-scroll-expand]");
  const img = frame?.querySelector<HTMLElement>(".video-thumbnail-img");
  if (!deck || !frame) return;

  const isMobile = window.matchMedia("(max-width: 640px)").matches;
  const startScale = isMobile ? 0.85 : 0.70;
  const startRadius = isMobile ? "16px" : "32px";
  const endRadius = "4px";

  // Initial GPU state
  gsap.set(frame, { scale: startScale, borderRadius: startRadius, force3D: true });
  if (img) gsap.set(img, { scale: 1.35, force3D: true });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: deck,
      start: "top 88%",
      end: "center 45%",
      scrub: 1.2, // Smooth inertia scrub
      invalidateOnRefresh: true,
    },
  });

  tl.to(frame, { scale: 1, borderRadius: endRadius, ease: "power2.out" }, 0);
  if (img) {
    tl.to(img, { scale: 1, ease: "power2.out" }, 0);
  }
}
```

### Recipe B: Ultra-Smooth Magnetic Attraction (`gsap.quickTo`)
Never use `gsap.to()` inside mousemove listeners! It creates garbage collection spikes. Use `gsap.quickTo()` for instant 60fps spring following:

```typescript
function initMagneticControls(): void {
  if (window.matchMedia("(pointer: coarse)").matches) return; // Ignore touch

  const targets = document.querySelectorAll<HTMLElement>("[data-magnetic]");

  targets.forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const deltaX = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
      const deltaY = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      xTo(deltaX);
      yTo(deltaY);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
  });
}
```

### Recipe C: Spatial 3D Card Tilt
Track pointer coordinates relative to card center, applying subtle 3D rotational tilt with zero layout reflows:

```typescript
function initSpatialMouseTilt(): void {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const stage = document.querySelector<HTMLElement>(".hero-video-frame");
  if (!stage) return;

  const rotX = gsap.quickTo(stage, "rotationX", { duration: 0.45, ease: "power2.out" });
  const rotY = gsap.quickTo(stage, "rotationY", { duration: 0.45, ease: "power2.out" });

  const onMove = (e: MouseEvent) => {
    const rect = stage.getBoundingClientRect();
    const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    rotY(Math.max(-8, Math.min(8, normX * 8)));
    rotX(Math.max(-8, Math.min(8, -normY * 8)));
  };

  const onLeave = () => {
    rotX(0);
    rotY(0);
  };

  stage.addEventListener("mousemove", onMove);
  stage.addEventListener("mouseleave", onLeave);
}
```

### Recipe D: Animated Telemetry & Node Flux Pulse
Cybernetic dashboards require living data pipelines:

```typescript
// Animated glowing SVG dash streams for pipeline connections
function initPipelineFlux(): void {
  const pipes = document.querySelectorAll<SVGPathElement>(".pipeline-flux-path");
  pipes.forEach((pipe) => {
    gsap.to(pipe, {
      strokeDashoffset: -40,
      repeat: -1,
      duration: 1.8,
      ease: "none",
    });
  });
}
```

---

## 5. Verification Checklist

Before considering kinetic motion complete, verify every item:

1. [ ] **GPU Profiling**: Open Chrome DevTools > Rendering > Paint Flashing. Zero green flashes during scroll or hover.
2. [ ] **Compositor Only**: In Chrome DevTools Performance tab, verify that CPU timeline shows 0ms Layout and 0ms Recalculate Style during animations.
3. [ ] **SPA Teardown**: Navigate to another page and back 5 times. Check `ScrollTrigger.getAll().length` and memory heap; verify no orphaned triggers or listeners.
4. [ ] **Touch Device Isolation**: Hover tilt and magnetic effects are disabled on mobile (`(pointer: coarse)` check).
5. [ ] **Reduced Motion**: Verify that enabling "prefers-reduced-motion: reduce" in OS settings completely disables motion and displays static content cleanly.
6. [ ] **Aesthetic Review**: Does the motion feel authoritative, measured, and high-impact like an aerospace console, rather than a bouncy cartoon?
