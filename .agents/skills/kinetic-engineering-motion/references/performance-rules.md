# Performance & Lifecycle Rules — Anti-AI-Slop Motion

To maintain a locked 60fps frame budget (16.6ms per frame) on modern 120Hz/60Hz displays without causing battery drain, heat, or scroll stutter, every kinetic animation must adhere to these non-negotiable rules.

---

## 1. The Composite-Only Transform Law

Browsers render web pages across three primary phases: **Layout (Reflow) -> Paint -> Composite**.

* **Layout/Reflow**: Calculating the geometry and position of all elements on the page. Extremely expensive.
* **Paint**: Filling in pixels, drawing text, borders, colors, and shadows. Moderate to expensive.
* **Composite**: Moving pre-rendered layers on the GPU. **Near-zero cost**.

### Strict Property Rules
| ✅ Permitted Properties (GPU Composite) | ❌ Strictly Forbidden Properties (Reflow/Repaint) |
| :--- | :--- |
| `transform: translate3d(x, y, 0)` (`x`, `y`) | `top`, `bottom`, `left`, `right` |
| `transform: scale(n)` (`scale`, `scaleX`, `scaleY`) | `width`, `height`, `min-width`, `max-height` |
| `transform: rotate(deg)` (`rotation`, `rotationX`) | `margin`, `padding` |
| `opacity` | `filter: blur()`, `backdrop-filter` (animated continuously) |
| `transform: skew()` | `box-shadow` (animated continuously during scroll) |

> [!WARNING]
> Never animate CSS `filter: blur()`, `box-shadow`, or `border-radius` during high-frequency scroll scrubbing (`ScrollTrigger scrub`). Pre-render borders and subtle glows statically, and animate layer `opacity` instead of changing blur radius.

---

## 2. Zero Garbage Collection during Pointer Events (`gsap.quickTo`)

A frequent cause of micro-stutter in AI-generated animations is creating new tween instances on every `mousemove` event:

```typescript
// ❌ AMATEUR / AI-SLOP PATTERN: Allocates a new Tween object on every mouse event!
window.addEventListener("mousemove", (e) => {
  gsap.to(element, { x: e.clientX, y: e.clientY, duration: 0.3 }); // 120 allocations/sec!
});
```

### The Kinetic Standard (`gsap.quickTo`)
`gsap.quickTo()` instantiates a reusable tween function once, updating an internal pointer without allocating heap memory or triggering Garbage Collection spikes:

```typescript
// ✅ KINETIC ENGINEERING PATTERN: Zero memory allocation per frame
const xTo = gsap.quickTo(element, "x", { duration: 0.35, ease: "power3.out" });
const yTo = gsap.quickTo(element, "y", { duration: 0.35, ease: "power3.out" });

window.addEventListener("mousemove", (e) => {
  xTo(e.clientX * 0.2);
  yTo(e.clientY * 0.2);
});
```

---

## 3. SPA Lifecycle Teardown (`gsap.context()`)

In modern reactive frameworks (Nuxt 4, Vue 3, Next.js, React), components mount and unmount dynamically. If animations and ScrollTriggers are not cleanly destroyed, orphaned listeners accumulate, causing:
1. Massive memory leaks.
2. Phantom ScrollTriggers firing on elements that no longer exist in the DOM.
3. 100% CPU utilization.

### Nuxt / Vue 3 Implementation Pattern
```vue
<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { initKineticMotion, destroyKineticMotion } from '~/utils/animations'

const route = useRoute()

onMounted(() => {
  initKineticMotion()
})

onBeforeUnmount(() => {
  destroyKineticMotion()
})

// Re-initialize cleanly when switching dynamic pages
watch(() => route.path, async () => {
  await nextTick()
  initKineticMotion()
})
</script>
```

### Inside the Animation Engine
```typescript
let masterContext: gsap.Context | null = null;

export function initKineticMotion(): void {
  destroyKineticMotion(); // Ensure clean slate

  masterContext = gsap.context(() => {
    // All ScrollTriggers, timelines, and tweens created inside this block
    // are registered to masterContext automatically.
  });
}

export function destroyKineticMotion(): void {
  if (masterContext) {
    masterContext.revert(); // Automatically kills all tweens, ScrollTriggers & listeners
    masterContext = null;
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}
```

---

## 4. ScrollTrigger Batching for Multi-Element Grids

When animating lists of cards, timeline items, or telemetry rows, querying and creating individual ScrollTriggers for 50 elements overwhelms the browser layout engine. Use `ScrollTrigger.batch()`:

```typescript
ScrollTrigger.batch(".telemetry-metric-card", {
  start: "top 90%",
  once: true,
  onEnter: (batch) => {
    gsap.from(batch, {
      opacity: 0,
      y: 24,
      stagger: 0.05,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });
  },
});
```

---

## 5. WebGL & Canvas Viewport Throttling

If a page features WebGL canvas shaders (such as procedural grain or fluid background meshes), the render loop **must** pause when scrolled out of view:

```typescript
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    startRenderLoop();
  } else {
    stopRenderLoop(); // Saves GPU & battery while user reads content below
  }
}, { threshold: 0.05 });

observer.observe(canvasElement);
```
