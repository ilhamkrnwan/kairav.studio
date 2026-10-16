# WebGL & OGL Procedural Grain Shaders

Large background video loops consume 10-30 MB of bandwidth, cause mobile memory pressure, and frequently stutter. 

The kinetic solution is **OGL** (a minimal, high-speed 6KB WebGL library) rendering a fragment shader that computes procedural simplex noise warping, dynamic color blending, and simulated analog film grain directly on the GPU.

---

## 1. Why OGL Over Three.js?

* **Bundle Footprint**: Three.js is ~600KB uncompressed; OGL is **~28KB (6KB gzipped)**.
* **Direct Pipeline**: OGL exposes raw `Renderer`, `Program`, `Mesh`, and `Triangle` primitives with zero scene-graph overhead.
* **Low Power**: Fragment shaders calculate per-pixel colors in a single pass on the device's GPU shader cores.

---

## 2. GLSL Fragment Shader Blueprint

```glsl
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_color1;       // e.g. Neon Lime #b6ff5c
uniform vec3 u_color2;       // e.g. Deep Obsidian #080c09
uniform vec3 u_color3;       // e.g. Forest Olive #243c14
uniform float u_warpStrength;
uniform float u_grainAmount;

// Simplex-inspired 2D hash/noise
vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
        dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
        dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  
  // Domain warping for organic fluid waves
  vec2 q = vec2(noise(uv * 3.0 + u_time * 0.1), noise(uv * 3.0 - u_time * 0.1));
  vec2 r = vec2(noise(uv * 4.0 + q * u_warpStrength), noise(uv * 4.0 - q * u_warpStrength));
  float f = noise(uv * 2.0 + r);

  // Smooth color blending between the 3 architectural palette tones
  vec3 color = mix(u_color2, u_color3, clamp(f * 2.0, 0.0, 1.0));
  color = mix(color, u_color1, clamp(pow(f, 3.0) * 1.5, 0.0, 1.0));

  // Procedural film grain (prevents color banding on 8-bit displays)
  float grain = fract(sin(dot(uv * (u_time * 0.01 + 1.0), vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * u_grainAmount;

  gl_FragColor = vec4(color, 1.0);
}
```

---

## 3. High-Performance Vue 3 / Nuxt Component Setup

Always attach an `IntersectionObserver` so the render loop ceases completely when scrolled out of view:

```vue
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Renderer, Program, Mesh, Triangle } from 'ogl'

const canvasRef = ref<HTMLCanvasElement | null>(null)
let renderer: Renderer | null = null
let animationFrameId: number | null = null
let isVisible = true

onMounted(() => {
  if (!canvasRef.value) return

  renderer = new Renderer({ canvas: canvasRef.value, alpha: false, antialias: false, powerPreference: 'high-performance' })
  const gl = renderer.gl
  const geometry = new Triangle(gl)

  const program = new Program(gl, {
    vertex: `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `,
    fragment: `/* GLSL shader code here */`,
    uniforms: {
      u_time: { value: 0 },
      u_resolution: { value: [gl.canvas.width, gl.canvas.height] },
      u_warpStrength: { value: 1.2 },
      u_grainAmount: { value: 0.08 },
    }
  })

  const mesh = new Mesh(gl, { geometry, program })

  const update = (time: number) => {
    if (!isVisible) return
    program.uniforms.u_time.value = time * 0.001
    renderer?.render({ scene: mesh })
    animationFrameId = requestAnimationFrame(update)
  }

  // Viewport Observer: Pause loop when user is not viewing canvas
  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting
    if (isVisible && !animationFrameId) {
      animationFrameId = requestAnimationFrame(update)
    } else if (!isVisible && animationFrameId) {
      cancelAnimationFrame(animationFrameId)
      animationFrameId = null
    }
  })
  observer.observe(canvasRef.value)

  animationFrameId = requestAnimationFrame(update)
})

onBeforeUnmount(() => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
})
</script>

<template>
  <canvas ref="canvasRef" class="procedural-grain-canvas" aria-hidden="true" />
</template>

<style scoped>
.procedural-grain-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
```
