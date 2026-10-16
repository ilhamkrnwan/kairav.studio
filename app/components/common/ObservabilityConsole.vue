<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps<{
  onPlayClick?: () => void
}>()

const currentTime = ref('20:34:56 UTC')
const latencyVal = ref('7.1')
const cpuVal = ref('34')
const requestsVal = ref('12,450')
const memoryVal = ref('5.8')

let timerInterval: any = null
let metricInterval: any = null

onMounted(() => {
  // 1. Live ticking UTC clock
  const updateClock = () => {
    const now = new Date()
    const h = String(now.getUTCHours()).padStart(2, '0')
    const m = String(now.getUTCMinutes()).padStart(2, '0')
    const s = String(now.getUTCSeconds()).padStart(2, '0')
    currentTime.value = `${h}:${m}:${s} UTC`
  }
  updateClock()
  timerInterval = setInterval(updateClock, 1000)

  // 2. Realistic micro-telemetry fluctuations
  metricInterval = setInterval(() => {
    // Latency oscillates between 6.7ms and 7.4ms
    const lat = (6.8 + Math.random() * 0.5).toFixed(1)
    latencyVal.value = lat

    // CPU fluctuates between 32% and 36%
    const cpu = Math.floor(32 + Math.random() * 5)
    cpuVal.value = String(cpu)

    // Memory micro drift
    const mem = (5.7 + Math.random() * 0.2).toFixed(1)
    memoryVal.value = mem

    // Requests jitter slightly
    const baseReq = 12400 + Math.floor(Math.random() * 120)
    requestsVal.value = baseReq.toLocaleString('en-US')
  }, 2200)
})

onBeforeUnmount(() => {
  if (timerInterval) clearInterval(timerInterval)
  if (metricInterval) clearInterval(metricInterval)
})
</script>

<template>
  <div class="observability-console" data-observability-console>
    <!-- Top System Header Bar -->
    <header class="console-header">
      <div class="header-left">
        <span class="status-indicator" aria-hidden="true">
          <span class="pulse-beacon" />
          <span class="dot-core" />
        </span>
        <span class="header-title">ENGINEERING OBSERVABILITY</span>
        <span class="header-divider">|</span>
        <span class="header-project">PROJECT: ATLAS v3.2</span>
      </div>

      <div class="header-right">
        <span class="status-badge">
          <span class="badge-label">STATUS:</span>
          <span class="badge-val">ONLINE</span>
        </span>
        <span class="header-divider">|</span>
        <time class="time-clock">{{ currentTime }}</time>
      </div>
    </header>

    <!-- Main Observability Grid -->
    <div class="console-body">
      <!-- ── ROW 1: REAL TELEMETRY + LATENCY METRICS ── -->
      <div class="telemetry-deck">
        <!-- 1. Real Telemetry Card -->
        <div class="console-card card--telemetry">
          <div class="card-head">
            <span class="card-title">REAL TELEMETRY</span>
            <div class="live-pill">
              <span class="live-dot" />
              <span>LIVE DATA</span>
            </div>
          </div>

          <div class="telemetry-metrics-grid">
            <!-- Service Latency Metric -->
            <div class="metric-row">
              <div class="metric-data-col">
                <span class="metric-label">SERVICE LATENCY</span>
                <div class="metric-num-wrap">
                  <span class="metric-val">{{ latencyVal }}</span>
                  <span class="metric-unit">ms</span>
                </div>
                <span class="metric-sub">▲ 21 7.1ms graph flux</span>
              </div>
              <div class="metric-graph-col">
                <svg viewBox="0 0 160 40" class="sparkline-svg" preserveAspectRatio="none">
                  <path
                    class="spark-wave spark-wave--emerald"
                    d="M0,25 Q15,5 30,22 T60,18 T90,30 T120,12 T150,22 L160,20"
                  />
                  <path
                    class="spark-wave-ghost"
                    d="M0,25 Q15,5 30,22 T60,18 T90,30 T120,12 T150,22 L160,20 L160,40 L0,40 Z"
                  />
                </svg>
              </div>
            </div>

            <!-- CPU Usage Metric -->
            <div class="metric-row">
              <div class="metric-data-col">
                <span class="metric-label">CPU USAGE</span>
                <div class="metric-num-wrap">
                  <span class="metric-val">{{ cpuVal }}</span>
                  <span class="metric-unit">%</span>
                </div>
              </div>
              <div class="metric-graph-col">
                <svg viewBox="0 0 160 30" class="sparkline-svg" preserveAspectRatio="none">
                  <path
                    class="spark-wave spark-wave--cyan"
                    d="M0,18 Q20,28 40,12 T80,22 T120,8 T160,15"
                  />
                </svg>
              </div>
            </div>

            <!-- Memory & Requests -->
            <div class="metric-row metric-row--split">
              <div class="mini-metric">
                <span class="metric-label">MEMORY</span>
                <div class="progress-bar-wrap">
                  <div class="progress-bar-fill" :style="{ width: `${(parseFloat(memoryVal) / 16) * 100}%` }" />
                </div>
                <span class="metric-footnote">{{ memoryVal }} GB / 16 GB</span>
              </div>

              <div class="mini-metric">
                <span class="metric-label">REQUESTS/SEC</span>
                <span class="metric-val-sm">{{ requestsVal }}</span>
                <span class="metric-footnote">req/s active</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. Latency Curve Card -->
        <div class="console-card card--latency">
          <div class="card-head">
            <span class="card-title">LATENCY (SUB-12MS METRICS)</span>
            <div class="p-scores">
              <span class="p-score">P95: <strong>8.2ms</strong></span>
              <span class="p-score">P99: <strong>10.9ms</strong></span>
              <span class="p-score p-score--highlight">MEDIAN: <strong>6.4ms</strong></span>
            </div>
          </div>

          <!-- Dual Flowing Area Chart -->
          <div class="latency-chart-frame">
            <svg viewBox="0 0 400 120" class="latency-chart-svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35" />
                  <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.0" />
                </linearGradient>
                <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#22c55e" stop-opacity="0.25" />
                  <stop offset="100%" stop-color="#22c55e" stop-opacity="0.0" />
                </linearGradient>
              </defs>

              <!-- Grid reference lines -->
              <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />
              <line x1="0" y1="65" x2="400" y2="65" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />
              <line x1="0" y1="95" x2="400" y2="95" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />

              <!-- Wave 1 (Ice Cyan) Area -->
              <path
                class="chart-area"
                d="M0,60 C40,40 70,80 110,50 C150,20 180,65 220,40 C260,15 300,55 340,35 C370,20 390,30 400,25 L400,120 L0,120 Z"
                fill="url(#cyanGrad)"
              />
              <path
                class="chart-line chart-line--cyan"
                d="M0,60 C40,40 70,80 110,50 C150,20 180,65 220,40 C260,15 300,55 340,35 C370,20 390,30 400,25"
              />

              <!-- Wave 2 (Emerald) Area -->
              <path
                class="chart-area"
                d="M0,85 C50,70 80,95 130,75 C180,55 210,85 260,65 C310,45 350,75 400,55 L400,120 L0,120 Z"
                fill="url(#emeraldGrad)"
              />
              <path
                class="chart-line chart-line--emerald"
                d="M0,85 C50,70 80,95 130,75 C180,55 210,85 260,65 C310,45 350,75 400,55"
              />
            </svg>

            <!-- Chart time markers -->
            <div class="chart-markers">
              <span>0s (Last 15m)</span>
              <span>7.5m</span>
              <span>Live (Edge Sync)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ── ROW 2: ARCHITECTURAL NODE PIPELINE (THE LIVING NETWORK) ── -->
      <div class="console-card card--pipeline">
        <div class="card-head">
          <div class="card-head-left">
            <span class="card-icon" aria-hidden="true">☍</span>
            <span class="card-title">ARCHITECTURAL NODE PIPELINES</span>
          </div>
          <span class="pipeline-throughput">THROUGHPUT: <strong>8.1 MB/s</strong> · ZERO PACKET LOSS</span>
        </div>

        <div class="pipeline-viewport">
          <!-- Ambient Blueprint Map Background -->
          <div class="pipeline-map-bg" aria-hidden="true">
            <div class="map-grid-overlay" />
          </div>

          <!-- Animated SVG Flux Streams -->
          <svg class="pipeline-flux-svg" viewBox="0 0 900 180" preserveAspectRatio="none">
            <!-- Stream 1: Gateway -> Auth -->
            <path class="flux-path flux-path--emerald" d="M 140,90 L 290,90" />
            <!-- Stream 2: Auth -> API -->
            <path class="flux-path flux-path--emerald" d="M 410,90 L 530,90" />
            <!-- Stream 3: API -> DB (Branch Up) -->
            <path class="flux-path flux-path--cyan" d="M 650,90 C 690,90 700,45 740,45" />
            <!-- Stream 4: API -> Cache (Direct Middle) -->
            <path class="flux-path flux-path--cyan" d="M 650,90 L 740,90" />
            <!-- Stream 5: API -> Logs (Branch Down) -->
            <path class="flux-path flux-path--emerald" d="M 650,90 C 690,90 700,135 740,135" />

            <!-- Traveling Energy Packets (Animated Beacons) -->
            <circle class="energy-packet packet-1" r="3.5" />
            <circle class="energy-packet packet-2" r="3.5" />
            <circle class="energy-packet packet-3" r="3.5" />
          </svg>

          <!-- Interactive Node Anchors -->
          <div class="nodes-layer">
            <!-- Node 1: Gateway -->
            <div class="node-pill node--gateway" style="left: 40px; top: 68px;">
              <span class="node-icon">✦</span>
              <div class="node-info">
                <span class="node-title">Gateway</span>
                <span class="node-status text-emerald">● Online</span>
              </div>
            </div>

            <!-- Node 2: Auth -->
            <div class="node-pill node--auth" style="left: 290px; top: 68px;">
              <span class="node-icon">👤</span>
              <div class="node-info">
                <span class="node-title">Auth</span>
                <span class="node-status text-emerald">200 OK</span>
              </div>
            </div>

            <!-- Node 3: API [V3] (Active Hub) -->
            <div class="node-pill node--api is-active-hub" style="left: 530px; top: 64px;">
              <span class="hub-pulse" />
              <div class="node-info">
                <span class="node-title">API [V3]</span>
                <span class="node-status text-cyan">8.1 MB/s</span>
              </div>
            </div>

            <!-- Node 4: DB -->
            <div class="node-pill node--db" style="left: 740px; top: 24px;">
              <span class="node-icon">⛁</span>
              <div class="node-info">
                <span class="node-title">DB (Edge)</span>
                <span class="node-status text-emerald">1.2ms Sync</span>
              </div>
            </div>

            <!-- Node 5: Cache -->
            <div class="node-pill node--cache" style="left: 740px; top: 68px;">
              <span class="node-icon">⚙</span>
              <div class="node-info">
                <span class="node-title">Redis Cache</span>
                <span class="node-status text-cyan">99.8% Hit</span>
              </div>
            </div>

            <!-- Node 6: Logs -->
            <div class="node-pill node--logs" style="left: 740px; top: 112px;">
              <span class="node-icon">📊</span>
              <div class="node-info">
                <span class="node-title">Telemetry</span>
                <span class="node-status text-emerald">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ── ROW 3: CODE INSPECTOR + DEPLOYMENTS & ALERTS ── -->
      <div class="lower-deck">
        <!-- Code Inspector Card -->
        <div class="console-card card--code">
          <div class="card-head">
            <span class="card-title">CODE INSPECTOR (ACTIVE COMMIT: #da4f7c1)</span>
            <span class="code-filepath">src/controllers/user_controller.rs</span>
          </div>

          <div class="code-viewport">
            <div class="laser-scanner" aria-hidden="true" />
            <pre class="code-body"><code><span class="line-no">110</span>  <span class="token-keyword">pub async fn</span> <span class="token-func">handle_telemetry_stream</span>(ctx: <span class="token-type">&amp;Context</span>) -&gt; <span class="token-type">Result&lt;Response&gt;</span> {
<span class="line-no">111</span>    <span class="token-comment">// Zero-copy high throughput buffer allocation</span>
<span class="line-no">112</span>    <span class="token-keyword">let mut</span> stream = ctx.<span class="token-func">open_sub_10ms_pipeline</span>().<span class="token-keyword">await</span>?;
<span class="line-no">113</span>    stream.<span class="token-func">verify_sub_100ms_ttfb</span>(&amp;ctx.geo_origin);
<span class="line-no">114</span>    <span class="token-keyword">Ok</span>(Response::<span class="token-func">with_active_health</span>(<span class="token-num">200</span>))
<span class="line-no">115</span>  }</code></pre>
          </div>
        </div>

        <!-- Deployments & Alerts Stack -->
        <div class="side-deck">
          <!-- Deployments Card -->
          <div class="console-card card--deployments">
            <div class="card-head">
              <span class="card-title">DEPLOYMENTS</span>
              <span class="deploy-status">LATEST: SUCCESS (3m ago)</span>
            </div>
            <div class="deploy-pipeline-bar">
              <span class="deploy-node is-done">main</span>
              <span class="deploy-arrow">→</span>
              <span class="deploy-node is-done">stage</span>
              <span class="deploy-arrow">→</span>
              <span class="deploy-node is-live">prod [ACTIVE]</span>
            </div>
          </div>

          <!-- Active Monitoring Alerts Card -->
          <div class="console-card card--alerts">
            <div class="card-head">
              <span class="card-title">SYSTEM AUDIT</span>
              <span class="alert-count text-emerald">0 CRITICAL</span>
            </div>
            <div class="alert-item">
              <span class="alert-dot text-emerald">●</span>
              <span class="alert-msg">Sub-100ms TTFB contract verified globally across 12 edge nodes.</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Center Magnetic Play Trigger Overlay -->
    <div class="center-play-overlay">
      <button
        id="hero-observability-play-btn"
        type="button"
        class="observability-play-btn"
        data-magnetic
        data-cursor-badge="EXPLORE"
        aria-label="Inspect Full Systems & Works"
        @click="props.onPlayClick?.()"
      >
        <span class="radar-ring radar-ring--outer" aria-hidden="true" />
        <span class="radar-ring radar-ring--inner" aria-hidden="true" />
        <span class="play-btn-core">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.observability-console {
  position: relative;
  width: 100%;
  height: 100%;
  background: #07080b;
  color: #f8f5ec;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  user-select: none;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: inherit;
}

/* ── Console Header ── */
.console-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 1.25rem;
  background: rgba(13, 17, 23, 0.95);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: #8b9bb4;
  z-index: 5;
}

.header-left, .header-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.status-indicator {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 10px;
  height: 10px;
}

.pulse-beacon {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: #22c55e;
  opacity: 0.6;
  animation: beaconPulse 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.dot-core {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #22c55e;
}

@keyframes beaconPulse {
  0% { transform: scale(1); opacity: 0.8; }
  100% { transform: scale(2.5); opacity: 0; }
}

.header-title {
  font-weight: 700;
  color: #f8f5ec;
}

.header-divider {
  color: rgba(255, 255, 255, 0.2);
}

.badge-val {
  color: #22c55e;
  font-weight: 700;
}

.time-clock {
  color: #f8f5ec;
  font-weight: 600;
}

/* ── Console Body & Decks ── */
.console-body {
  position: relative;
  flex: 1;
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  overflow: hidden;
}

.console-card {
  background: rgba(13, 17, 23, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  padding: 0.85rem 1rem;
  backdrop-filter: blur(8px);
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.65rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #71717a;
  text-transform: uppercase;
}

.card-title {
  color: #e4e4e7;
}

/* ── Telemetry Deck ── */
.telemetry-deck {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 900px) {
  .telemetry-deck {
    grid-template-columns: 45% 55%;
  }
}

.live-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.58rem;
  color: #22c55e;
  letter-spacing: 0.08em;
}

.live-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #22c55e;
  animation: liveBlink 1.4s ease infinite;
}

@keyframes liveBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.telemetry-metrics-grid {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.metric-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.metric-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.metric-data-col {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.metric-label {
  font-size: 0.58rem;
  color: #71717a;
  letter-spacing: 0.08em;
}

.metric-num-wrap {
  display: flex;
  align-items: baseline;
  gap: 0.2rem;
}

.metric-val {
  font-size: 1.35rem;
  font-weight: 700;
  color: #f8f5ec;
  line-height: 1;
}

.metric-unit {
  font-size: 0.7rem;
  color: #a1a1aa;
}

.metric-sub {
  font-size: 0.55rem;
  color: #22c55e;
}

.metric-graph-col {
  width: 140px;
  height: 32px;
}

.sparkline-svg {
  width: 100%;
  height: 100%;
}

.spark-wave {
  fill: none;
  stroke-width: 2px;
  stroke-linecap: round;
}

.spark-wave--emerald {
  stroke: #22c55e;
  filter: drop-shadow(0 0 4px rgba(34, 197, 94, 0.5));
  stroke-dasharray: 200;
  animation: waveDraw 4s linear infinite;
}

.spark-wave--cyan {
  stroke: #38bdf8;
  filter: drop-shadow(0 0 4px rgba(56, 189, 248, 0.5));
}

.spark-wave-ghost {
  fill: rgba(34, 197, 94, 0.08);
}

@keyframes waveDraw {
  0% { stroke-dashoffset: 200; }
  50% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -200; }
}

.metric-row--split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.mini-metric {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.progress-bar-wrap {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: #22c55e;
  border-radius: 2px;
  transition: width 0.6s ease;
}

.metric-val-sm {
  font-size: 0.95rem;
  font-weight: 700;
  color: #f8f5ec;
}

.metric-footnote {
  font-size: 0.55rem;
  color: #71717a;
}

/* ── Latency Chart Card ── */
.p-scores {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.6rem;
}

.p-score strong {
  color: #f8f5ec;
}

.p-score--highlight strong {
  color: #38bdf8;
}

.latency-chart-frame {
  position: relative;
  width: 100%;
  height: 110px;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 3px;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.latency-chart-svg {
  width: 100%;
  height: 85px;
}

.chart-line {
  fill: none;
  stroke-width: 2px;
}

.chart-line--cyan {
  stroke: #38bdf8;
  filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.6));
}

.chart-line--emerald {
  stroke: #22c55e;
  filter: drop-shadow(0 0 6px rgba(34, 197, 94, 0.6));
}

.chart-markers {
  display: flex;
  justify-content: space-between;
  font-size: 0.55rem;
  color: #71717a;
}

/* ── Architectural Node Pipeline ── */
.card--pipeline {
  position: relative;
  overflow: hidden;
}

.pipeline-throughput {
  font-size: 0.6rem;
  color: #71717a;
}

.pipeline-throughput strong {
  color: #38bdf8;
}

.pipeline-viewport {
  position: relative;
  width: 100%;
  height: 180px;
  border-radius: 4px;
  background: radial-gradient(circle at 60% 50%, rgba(13, 25, 35, 0.6) 0%, rgba(5, 7, 10, 0.95) 100%);
  border: 1px solid rgba(255, 255, 255, 0.05);
  overflow: hidden;
}

.pipeline-map-bg {
  position: absolute;
  inset: 0;
  opacity: 0.15;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
}

.pipeline-flux-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.flux-path {
  fill: none;
  stroke-width: 2px;
  stroke-linecap: round;
  stroke-dasharray: 6 8;
  animation: fluxFlow 1.6s linear infinite;
}

.flux-path--emerald {
  stroke: #22c55e;
  filter: drop-shadow(0 0 5px rgba(34, 197, 94, 0.7));
}

.flux-path--cyan {
  stroke: #38bdf8;
  filter: drop-shadow(0 0 5px rgba(56, 189, 248, 0.7));
}

@keyframes fluxFlow {
  to {
    stroke-dashoffset: -28;
  }
}

.nodes-layer {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.node-pill {
  position: absolute;
  background: rgba(10, 14, 20, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
  border-radius: 4px;
  padding: 0.35rem 0.65rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  transition: transform 0.2s ease, border-color 0.2s ease;
  cursor: pointer;
}

.node-pill:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.35);
}

.node-icon {
  font-size: 0.75rem;
  color: #cbd5e1;
}

.node-info {
  display: flex;
  flex-direction: column;
}

.node-title {
  font-size: 0.65rem;
  font-weight: 700;
  color: #f8f5ec;
  line-height: 1.1;
}

.node-status {
  font-size: 0.52rem;
  letter-spacing: 0.05em;
}

.text-emerald { color: #22c55e; }
.text-cyan { color: #38bdf8; }

.is-active-hub {
  border-color: #38bdf8;
  box-shadow: 0 0 20px rgba(56, 189, 248, 0.35);
}

.hub-pulse {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 8px #38bdf8;
  animation: beaconPulse 1.8s infinite;
}

/* ── Lower Deck: Code & Deployments ── */
.lower-deck {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 900px) {
  .lower-deck {
    grid-template-columns: 58% 42%;
  }
}

.code-filepath {
  font-size: 0.58rem;
  color: #71717a;
  text-transform: none;
}

.code-viewport {
  position: relative;
  background: #050608;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 3px;
  padding: 0.65rem 0.85rem;
  overflow: hidden;
}

.laser-scanner {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, #22c55e 50%, transparent 100%);
  box-shadow: 0 0 8px #22c55e;
  animation: laserScan 3.5s ease-in-out infinite;
  pointer-events: none;
}

@keyframes laserScan {
  0% { transform: translateY(0); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(90px); opacity: 0; }
}

.code-body {
  margin: 0;
  font-size: 0.62rem;
  line-height: 1.5;
  color: #cbd5e1;
  font-family: inherit;
}

.line-no {
  color: #52525b;
  margin-right: 0.5rem;
  user-select: none;
}

.token-keyword { color: #f43f5e; font-weight: 600; }
.token-func { color: #38bdf8; }
.token-type { color: #22c55e; }
.token-comment { color: #71717a; font-style: italic; }
.token-num { color: #fbbf24; }

.side-deck {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.deploy-status {
  font-size: 0.58rem;
  color: #22c55e;
}

.deploy-pipeline-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.65rem;
}

.deploy-node {
  padding: 0.2rem 0.5rem;
  border-radius: 3px;
  font-weight: 700;
}

.deploy-node.is-done {
  background: rgba(34, 197, 94, 0.15);
  color: #22c55e;
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.deploy-node.is-live {
  background: rgba(56, 189, 248, 0.18);
  color: #38bdf8;
  border: 1px solid rgba(56, 189, 248, 0.4);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.25);
}

.deploy-arrow {
  color: #52525b;
}

.alert-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.62rem;
  color: #a1a1aa;
}

.alert-dot {
  font-size: 0.55rem;
}

/* ── Center Magnetic Play Trigger ── */
.center-play-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  pointer-events: none;
}

.observability-play-btn {
  pointer-events: auto;
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: rgba(7, 8, 11, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #f8f5ec;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.8), 0 0 24px rgba(255, 255, 255, 0.12);
  transition:
    transform 280ms cubic-bezier(0.16, 1, 0.3, 1),
    background 200ms ease,
    border-color 200ms ease,
    box-shadow 280ms ease;
}

.radar-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed rgba(255, 255, 255, 0.2);
  pointer-events: none;
}

.radar-ring--outer {
  inset: -14px;
  animation: radarRotate 25s linear infinite;
}

.radar-ring--inner {
  inset: -7px;
  border-style: dotted;
  animation: radarRotate 15s linear infinite reverse;
}

@keyframes radarRotate {
  to { transform: rotate(360deg); }
}

.observability-play-btn:hover {
  transform: scale(1.14);
  background: #ffffff;
  color: #07080b;
  border-color: #ffffff;
  box-shadow: 0 0 45px rgba(255, 255, 255, 0.45);
}

.observability-play-btn:hover .radar-ring {
  border-color: rgba(255, 255, 255, 0.4);
}

.play-btn-core {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
