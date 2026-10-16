# Magnetic Cursor Dynamics & 3D Spatial Tilt

Tactile feedback is what separates an elite, luxury engineering website from sterile, flat software. By anchoring interactive targets to the user's cursor and introducing perspective depth, the interface feels alive and responsive.

---

## 1. The Physics of Magnetic Attraction

When the user's pointer hovers near an interactive target (such as a primary CTA button, play toggle, or pill badge), the target stretches and glides toward the cursor.

### Mathematical Model
* **Delta X**: `(cursorX - elementCenterX) * pullRatio` (typically `0.22 - 0.32`).
* **Delta Y**: `(cursorY - elementCenterY) * pullRatio`.
* **Damping Duration**: `0.35s` with `power3.out`.

```typescript
import { gsap } from "gsap";

export function initMagneticTargets(selector = "[data-magnetic]"): void {
  // Disable immediately on mobile/touch screens
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  const elements = document.querySelectorAll<HTMLElement>(selector);

  elements.forEach((el) => {
    // Instantiate quickTo functions once (zero allocation during mousemove)
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate damped pull
      const deltaX = (e.clientX - centerX) * 0.28;
      const deltaY = (e.clientY - centerY) * 0.28;

      xTo(deltaX);
      yTo(deltaY);
    };

    const handleMouseLeave = () => {
      // Snap gracefully back to resting state
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
  });
}
```

---

## 2. Interactive 3D Spatial Tilt

For prominent cards, hero phone mockups, or telemetry consoles, 3D tilt calculates the distance of the pointer from the card's center, rotating on the X and Y axes within strict constraints (maximum ±10° to ±14°).

### Mathematical Normalization
* **Normalized X**: `(cursorX - centerX) / (cardWidth / 2)` -> Range: `[-1.0, 1.0]`.
* **Normalized Y**: `(cursorY - centerY) / (cardHeight / 2)` -> Range: `[-1.0, 1.0]`.
* **Rotation Y**: `normX * maxAngle` (mouse moves right -> card rotates right).
* **Rotation X**: `-normY * maxAngle` (mouse moves up -> top tilts toward viewer).

```typescript
export function initSpatialTilt(cardSelector = "[data-3d-tilt]", maxAngle = 10): void {
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  const cards = document.querySelectorAll<HTMLElement>(cardSelector);

  cards.forEach((card) => {
    const rotXTo = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power2.out" });
    const rotYTo = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = (e.clientX - centerX) / (rect.width / 2);
      const normY = (e.clientY - centerY) / (rect.height / 2);

      // Clamp values between -maxAngle and +maxAngle
      rotYTo(Math.max(-maxAngle, Math.min(maxAngle, normX * maxAngle)));
      rotXTo(Math.max(-maxAngle, Math.min(maxAngle, -normY * maxAngle)));
    };

    const handleMouseLeave = () => {
      rotXTo(0);
      rotYTo(0);
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);
  });
}
```

### Necessary CSS Setup
For 3D rotations to render correctly with depth, parent elements must have `perspective`:

```css
.card-perspective-parent {
  perspective: 1000px;
}

[data-3d-tilt] {
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform;
}
```
