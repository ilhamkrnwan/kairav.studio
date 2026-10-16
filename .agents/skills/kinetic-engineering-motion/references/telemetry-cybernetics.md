# Cybernetic Telemetry & Node Flux

The **Atlas Observability** console aesthetic merges architectural command-line telemetry with futuristic cybernetics. Rather than looking like a generic software dashboard, it feels like an aerospace command console or a live trading terminal.

---

## 1. Aesthetic Ingredients

1. **High-Contrast Dark Canvas**: Deep obsidian background (`#07080b` / `#0d1117`) paired with crisp hairline borders (`rgba(255, 255, 255, 0.08)` or `rgba(182, 255, 92, 0.2)`).
2. **Neon Accent Beacons**: Electric Lime (`#b6ff5c`), Cyan (`#00f0ff` / `#38bdf8`), and Amber Warning (`#f59e0b`).
3. **JetBrains Mono Telemetry**: All numbers, timestamps, git commits, and latency measurements are rendered in tabular numbers (`font-variant-numeric: tabular-nums`).
4. **Living Pipelines (SVG Flux)**: Flowing dotted connections between architectural nodes that signify live packet transmission.

---

## 2. Animated SVG Architectural Node Pipeline

This component recreates the dynamic node flow seen in the Atlas Observability pipeline:

```html
<div class="node-pipeline-container">
  <!-- Interactive World Map or Blueprint Grid Background -->
  <div class="pipeline-grid-bg" aria-hidden="true"></div>

  <!-- SVG Live Flux Streams -->
  <svg class="pipeline-streams-svg" viewBox="0 0 600 240" fill="none">
    <!-- Stream 1: Gateway -> Auth -->
    <path class="flux-stream flux-stream--lime" d="M 120 120 L 220 120" />
    
    <!-- Stream 2: Auth -> API -->
    <path class="flux-stream flux-stream--lime" d="M 280 120 L 360 120" />
    
    <!-- Stream 3: API -> DB (Branch Up) -->
    <path class="flux-stream flux-stream--cyan" d="M 420 120 C 460 120, 470 60, 500 60" />
    
    <!-- Stream 4: API -> Cache (Branch Middle) -->
    <path class="flux-stream flux-stream--cyan" d="M 420 120 L 500 120" />
    
    <!-- Stream 5: API -> Logs (Branch Down) -->
    <path class="flux-stream flux-stream--lime" d="M 420 120 C 460 120, 470 180, 500 180" />
  </svg>

  <!-- HTML Node Overlays for Accessibility & Content -->
  <div class="pipeline-node node--gateway" style="left: 40px; top: 96px;">
    <span class="node-icon">✦</span>
    <span class="node-title">Gateway</span>
    <span class="node-badge">Online</span>
  </div>

  <div class="pipeline-node node--auth" style="left: 200px; top: 96px;">
    <span class="node-icon">👤</span>
    <span class="node-title">Auth</span>
    <span class="node-badge">200 OK</span>
  </div>

  <div class="pipeline-node node--api" style="left: 340px; top: 96px;">
    <span class="node-title">API [V3]</span>
    <span class="node-speed">8.1 MB/s</span>
  </div>
</div>
```

### High-Performance SVG Stream CSS & Animation

```css
.pipeline-streams-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.flux-stream {
  stroke-width: 2px;
  stroke-linecap: round;
  stroke-dasharray: 6 8;
  animation: fluxPulse 1.2s linear infinite;
}

.flux-stream--lime {
  stroke: #b6ff5c;
  filter: drop-shadow(0 0 6px rgba(182, 255, 92, 0.6));
}

.flux-stream--cyan {
  stroke: #00f0ff;
  filter: drop-shadow(0 0 6px rgba(0, 240, 255, 0.6));
}

@keyframes fluxPulse {
  to {
    stroke-dashoffset: -28;
  }
}

/* Node card styling */
.pipeline-node {
  position: absolute;
  background: rgba(18, 22, 20, 0.85);
  border: 1px solid rgba(182, 255, 92, 0.3);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
  padding: 0.5rem 0.85rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
}
```

---

## 3. High-Velocity Numeric Counter Tickers

When animating metrics like "12,450 req/s" or "7.1 ms", do not jerkily update innerHTML with `setInterval`. Use GSAP's `snap` to increment cleanly:

```typescript
import { gsap } from "gsap";

export function animateTelemetryMetrics(): void {
  // 1. Integer counter (e.g. Requests / sec)
  const reqEl = document.querySelector<HTMLElement>("[data-counter-requests]");
  if (reqEl) {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 12450,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: () => {
        reqEl.textContent = Math.round(obj.val).toLocaleString("en-US");
      },
    });
  }

  // 2. Decimal Latency counter (e.g. 7.1 ms)
  const latEl = document.querySelector<HTMLElement>("[data-counter-latency]");
  if (latEl) {
    const obj = { val: 45.0 };
    gsap.to(obj, {
      val: 7.1,
      duration: 1.4,
      ease: "power3.out",
      onUpdate: () => {
        latEl.textContent = obj.val.toFixed(1);
      },
    });
  }
}
```

---

## 4. Glowing Sparklines & Canvas Waves

For high-speed real-time sparklines without loading heavy charting libraries (like Chart.js), use a lightweight SVG path with `stroke-dasharray`:

```typescript
export function animateSparkline(svgPath: SVGPathElement): void {
  const length = svgPath.getTotalLength();
  
  gsap.set(svgPath, {
    strokeDasharray: length,
    strokeDashoffset: length,
  });

  gsap.to(svgPath, {
    strokeDashoffset: 0,
    duration: 1.4,
    ease: "power2.out",
  });
}
```
