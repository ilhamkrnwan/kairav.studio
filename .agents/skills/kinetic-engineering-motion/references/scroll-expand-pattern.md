# The Scroll-Expand Camera Zoom Blueprint

The **Scroll-Expand Camera Zoom** is the hallmark of modern high-end studio websites (such as Apple Product Keynotes and Kairav Studio Atlas). 

It begins as a compact, pill-like or rounded floating preview card (`scale: 0.68 - 0.82`, `border-radius: 32px`), with the inner media pre-zoomed (`scale: 1.35`). As the user scrolls into the viewport, the container smoothly expands to 100% full-width (`scale: 1.0`, `border-radius: 4px`), while the inner media counter-zooms back to `1.0`.

This creates a visceral feeling of the camera "flying" into the interface.

---

## 1. Mathematical Mechanics

```
Scroll Progress: 0% (Card entering viewport)
┌──────────────────────────────────────────────┐
│ Viewport                                     │
│                                              │
│         ┌──────────────────────┐             │
│         │ Container: scale 0.7 │             │
│         │ Radius: 32px         │             │
│         │ (Inner Media: 1.35)  │             │
│         └──────────────────────┘             │
└──────────────────────────────────────────────┘

                     ▼ (User Scrolls Down)

Scroll Progress: 100% (Pin / Full Expansion)
┌──────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────┐ │
│ │ Container: scale 1.0                     │ │
│ │ Radius: 4px                              │ │
│ │ Inner Media: scale 1.0 (Counter-Zoomed)  │ │
│ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

---

## 2. HTML Structure

```html
<section class="hero-showcase-section">
  <div class="scroll-expand-container">
    <div class="scroll-expand-wrapper">
      <!-- Main Target Frame -->
      <div class="hero-video-frame" data-scroll-expand>
        <!-- Architectural Telemetry Border Overlay -->
        <div class="video-frame-border" aria-hidden="true"></div>
        
        <!-- Inner Media (Counter-zoomed) -->
        <img
          src="/images/telemetry-preview.avif"
          alt="Engineering Observability Telemetry"
          class="video-thumbnail-img"
          width="1280"
          height="800"
          loading="eager"
        />

        <!-- Ambient Vignette & Gradient Scrim -->
        <div class="video-overlay-gradient" aria-hidden="true"></div>

        <!-- Magnetic Center Interactive Action Button -->
        <button
          type="button"
          class="hero-play-button"
          data-magnetic
          aria-label="Inspect Full Telemetry System"
        >
          <span class="play-icon">▶</span>
        </button>
      </div>
    </div>
  </div>
</section>
```

---

## 3. High-Performance CSS

```css
.scroll-expand-container {
  position: relative;
  width: 100%;
  max-width: 88rem;
  margin: 0 auto;
  padding: 0 clamp(1rem, 3vw, 2.5rem);
}

.scroll-expand-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  perspective: 1000px;
}

.hero-video-frame {
  position: relative;
  width: 100%;
  max-width: 1264px;
  background-color: #07080b;
  overflow: hidden;
  box-shadow: 
    0 24px 80px rgba(0, 0, 0, 0.7),
    0 0 40px rgba(182, 255, 92, 0.08);
  border: 1px solid rgba(182, 255, 92, 0.2);
  transform-origin: center center;
  will-change: transform, border-radius;
}

.video-thumbnail-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transform-origin: center center;
  will-change: transform;
}

.hero-play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 4rem;
  height: 4rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.9);
  color: #07080b;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  box-shadow: 0 0 30px rgba(182, 255, 92, 0.4);
  z-index: 10;
  will-change: transform;
}
```

---

## 4. GSAP Scrub Implementation

```typescript
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function setupScrollExpand(deckSelector = ".scroll-expand-container"): void {
  const deck = document.querySelector<HTMLElement>(deckSelector);
  const frame = deck?.querySelector<HTMLElement>("[data-scroll-expand]");
  const img = frame?.querySelector<HTMLElement>(".video-thumbnail-img");
  const playBtn = frame?.querySelector<HTMLElement>(".hero-play-button");

  if (!deck || !frame) return;

  const isMobile = window.matchMedia("(max-width: 640px)").matches;
  const startScale = isMobile ? 0.84 : 0.70;
  const startRadius = isMobile ? "20px" : "32px";
  const endRadius = "4px";
  const startZoom = 1.35; // Counter-zoom initial ratio

  // 1. Establish initial GPU state without flash of unstyled content
  gsap.set(frame, {
    scale: startScale,
    borderRadius: startRadius,
    transformOrigin: "center center",
    force3D: true,
  });

  if (img) {
    gsap.set(img, {
      scale: startZoom,
      transformOrigin: "center center",
      force3D: true,
    });
  }

  // 2. Build scrubbed timeline tied to scroll position
  const expandTl = gsap.timeline({
    scrollTrigger: {
      trigger: deck,
      start: "top 85%",
      end: "center 48%",
      scrub: 1.2, // 1.2s smooth dampening inertia
      invalidateOnRefresh: true,
    },
  });

  // Expand container
  expandTl.to(
    frame,
    {
      scale: 1,
      borderRadius: endRadius,
      ease: "power2.out",
    },
    0
  );

  // Counter-zoom interior media
  if (img) {
    expandTl.to(
      img,
      {
        scale: 1,
        ease: "power2.out",
      },
      0
    );
  }

  // Subtle button elevation
  if (playBtn) {
    expandTl.fromTo(
      playBtn,
      { scale: 0.88, opacity: 0.85 },
      { scale: 1.0, opacity: 1.0, ease: "power2.out" },
      0
    );
  }
}
```
