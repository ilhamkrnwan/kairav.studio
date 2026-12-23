<script setup lang="ts">
import { members, avatar, findMember } from '~/data/members'
import { projects, type Project } from '~/data/projects'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  description: () => t('Kairav Studio builds websites and landing pages, system integration, AI adoption, and IoT. After launch, we maintain it, hand it over, or come when called.'),
  ogTitle: () => t('Kairav Studio: websites, system integration, AI, and IoT'),
  ogDescription: () => t('Websites, system integration, AI adoption, and IoT, with a care model you can choose.')
})

// hero constellation: where each member sits (layout only; the members come from app/data)
const spots: Record<string, { side: 'l' | 'r', t: number, y: number, ay: number, keep?: true }> = {
  adianvel: { side: 'l', t: 0.9, y: 40, ay: 64, keep: true },
  fantzyyy: { side: 'l', t: 0.45, y: 150, ay: 100 },
  HudaMuliya: { side: 'l', t: 0.85, y: 250, ay: 136 },
  ilhamkrnwan: { side: 'l', t: 0.12, y: 30, ay: 172, keep: true },
  ilhamust: { side: 'l', t: 0.2, y: 262, ay: 208 },
  Mofttach: { side: 'l', t: 0.55, y: 70, ay: 82 },
  JurisDataNerd: { side: 'r', t: 0.9, y: 40, ay: 64, keep: true },
  rahmativaldy: { side: 'r', t: 0.45, y: 150, ay: 100 },
  'Reyyy-05': { side: 'r', t: 0.85, y: 250, ay: 136 },
  san1700: { side: 'r', t: 0.55, y: 70, ay: 82 },
  ulililzam: { side: 'r', t: 0.12, y: 30, ay: 172, keep: true },
  zer005: { side: 'r', t: 0.2, y: 262, ay: 208 }
}
const nodes = members.filter(m => spots[m.handle]).map(m => ({ m, ...spots[m.handle]! }))

const half = Math.ceil(members.length / 2)
const rowsA = members.slice(0, half)
const rowsB = members.slice(half)

// ponytail: tile sizes of the prototype's 3×3 grid, by position; slots 2–8 fill as real projects arrive (K25).
// The invite tile takes the next free slot, and the prototype's wide 9th slot once 8 projects exist.
const size = ['pj--xl', 'pj--tall', '', '', '', 'pj--half', 'pj--half', '']
const inviteSize = computed(() => {
  const n = Math.min(projects.length, 8)
  return n === 2 ? 'pj--full' : (size[n] ?? 'pj--wide')
})
const faq = [
  { q: 'What services does Kairav Studio offer?', a: 'Websites and landing pages, system integration, AI adoption, and IoT. If you need something else, tell us anyway; we will say honestly if it is not our area.' },
  { q: 'What happens after the project launches?', a: 'You pick one: we look after it regularly, we hand the code and access over to your team, or you call us when you need fixes and new features.' },
  { q: 'Can you continue a system I already have?', a: 'Yes. We study the code and the server first, then tell you what needs fixing before adding features.' },
  { q: 'Who works on my project?', a: 'The Kairav developers whose skills fit your needs best. Their names are listed on the project, so you know who is responsible.' },
  { q: 'How much does it cost?', a: 'It depends on the scope. Once the needs are clear, we send a breakdown of the work and the cost before we start, so there are no surprise bills.' }
]
const team = (p: Project) => Object.keys(p.roles).map(h => findMember(h)).filter(m => !!m)

onMounted(() => {
  // ponytail: lays the constellation out in real pixels, so the card never covers a member at any width
  const cn = document.querySelector<HTMLElement>('[data-cn]')!, svg = cn.querySelector('.cn__lines')!
  const ns = 'http://www.w3.org/2000/svg', CARD = 220, GAP = 54
  const xOf = (el: HTMLElement, half: number) => { const dx = CARD + GAP + (+el.dataset.t!) * Math.max(0, half - CARD - GAP - 28); return el.dataset.side === 'l' ? half - dx : half + dx }
  function layout() {
    const W = cn.clientWidth, half = W / 2
    svg.setAttribute('viewBox', `0 0 ${W} 380`)
    const wires = svg.querySelector('.cn__wires')!, flows = svg.querySelector('.cn__flows')!
    wires.replaceChildren(); flows.replaceChildren()
    cn.querySelectorAll<HTMLElement>('.cn__tool').forEach((el) => { el.style.left = xOf(el, half) + 'px'; el.style.top = el.dataset.y + 'px' })
    cn.querySelectorAll<HTMLElement>('.cn__node').forEach((el) => {
      const x = xOf(el, half), y = +el.dataset.y!; el.style.left = x + 'px'; el.style.top = y + 'px'
      const g = el.nextElementSibling as HTMLElement | null; if (g?.classList.contains('cn__glow')) { g.style.left = x + 'px'; g.style.top = y + 'px' }
      if (getComputedStyle(el).display === 'none') return
      const ex = el.dataset.side === 'l' ? half - CARD : half + CARD, ay = +el.dataset.ay!, mx = (ex + x) / 2
      const d = `M${ex} ${ay} H${mx} V${y + 24} H${x}`
      const w = document.createElementNS(ns, 'path'); w.setAttribute('d', d); wires.append(w)
      const f = document.createElementNS(ns, 'path'); f.setAttribute('d', d); f.setAttribute('pathLength', '100'); f.style.setProperty('--i', el.style.getPropertyValue('--i')); flows.append(f)
    })
  }
  cn.querySelectorAll<HTMLElement>('.cn__node').forEach((el) => { const g = document.createElement('span'); g.className = 'cn__glow'; g.setAttribute('aria-hidden', 'true'); g.style.setProperty('--i', el.style.getPropertyValue('--i')); el.after(g) })
  layout(); addEventListener('resize', layout)

  // team: the photo of the member under the pointer floats beside it (photos come from the wall above, same order as the list)
  const rows = [...document.querySelectorAll<HTMLElement>('#anggota .rows a.member')], wall = [...document.querySelectorAll<HTMLImageElement>('#anggota .wall img')]
  if (!rows.length || rows.length !== wall.length) return
  const peek = document.createElement('img'); peek.className = 'mb-peek'; peek.alt = ''; peek.setAttribute('aria-hidden', 'true'); document.body.append(peek)
  const W = 148, place = (x: number, y: number) => {
    const left = x + 16 + W > innerWidth ? x - 16 - W : x + 16
    const top = y - W - 16 < 80 ? y + 24 : y - W - 16 // above the pointer, so the row stays readable; below it near the top
    peek.style.translate = `${left}px ${Math.min(top, innerHeight - W - 12)}px`
  }
  rows.forEach((a, i) => {
    const show = () => { peek.src = wall[i]!.src.replace('s=160', 's=320'); peek.classList.add('is-on') }
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; place(e.clientX, e.clientY); show() })
    a.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; place(e.clientX, e.clientY); if (!peek.classList.contains('is-on')) show() })
    a.addEventListener('pointerleave', () => peek.classList.remove('is-on'))
    a.addEventListener('focus', () => { const r = a.getBoundingClientRect(); place(r.left + Math.min(r.width, 360), r.top + r.height / 2); show() })
    a.addEventListener('blur', () => peek.classList.remove('is-on'))
  })
  addEventListener('scroll', () => peek.classList.remove('is-on'), { passive: true })
})
</script>

<template>
<!-- type: service. moments: word-highlight in #tentang; hero: constellation that pops in, then energy runs along every line (kairavstudio.md §1.1, K25, K26) -->
<main id="top">
  <section class="hero hero--centred" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text">
      <div class="hero__c">
        <span class="pill"><span class="dot" aria-hidden="true"></span>{{ $t('Taking on new projects') }}</span>
        <h1 id="hero-h">{{ $t('Have a project idea? We build it until it runs') }}</h1>
        <p class="hero__lead">{{ $t('Websites and landing pages, system integration, AI adoption, and IoT. After launch, you choose: we look after it, you run it yourself, or you call us when you need fixes and new features.') }}</p>
        <div class="btn-row">
          <a class="btn btn--primary" :href="`mailto:${site.email}`">{{ $t('Tell us about your project') }}</a>
          <a class="btn btn--secondary" href="#layanan">{{ $t('See services') }}</a>
        </div>
      </div>
      <div class="hero__window cn" data-cn>
        <svg class="cn__lines" aria-hidden="true"><g class="cn__wires"></g><g class="cn__flows"></g></svg>
        <div class="cn__people" role="img" :aria-label="$t('Kairav Studio developers connected to every project')"><img v-for="(n, i) in nodes" :key="n.m.handle" class="cn__node" :class="{ keep: n.keep }" :src="avatar(n.m)" alt="" :data-side="n.side" :data-t="n.t" :data-y="n.y" :data-ay="n.ay" :style="`--i:${i}`" width="48" height="48"></div>
        <div class="cn__tools" :aria-label="$t('Services and AI models we often connect to projects')"><span class="cn__tool" data-side="l" data-t="0.55" data-y="-10" style="--i:0" title="Claude"><img src="/kit/icons/claude.svg" alt="Claude" width="24" height="24"></span><span class="cn__tool" data-side="l" data-t="1" data-y="150" style="--i:1" title="WhatsApp"><img src="/kit/icons/whatsapp.svg" alt="WhatsApp" width="24" height="24"></span><span class="cn__tool" data-side="l" data-t="0.6" data-y="330" style="--i:2" title="DeepSeek"><img src="/kit/icons/deepseek.svg" alt="DeepSeek" width="24" height="24"></span><span class="cn__tool" data-side="l" data-t="0" data-y="342" style="--i:3" title="Database"><img src="/kit/icons/database.svg" alt="Database" width="24" height="24"></span><span class="cn__tool" data-side="r" data-t="0.55" data-y="-10" style="--i:4" title="Gemini"><img src="/kit/icons/gemini.svg" alt="Gemini" width="24" height="24"></span><span class="cn__tool" data-side="r" data-t="1" data-y="150" style="--i:5" title="Telegram"><img src="/kit/icons/telegram.svg" alt="Telegram" width="24" height="24"></span><span class="cn__tool" data-side="r" data-t="0.6" data-y="330" style="--i:6" title="ChatGPT"><img src="/kit/icons/openai.svg" alt="ChatGPT" width="24" height="24"></span><span class="cn__tool" data-side="r" data-t="0" data-y="342" style="--i:7" title="Google"><img src="/kit/icons/google.svg" alt="Google" width="24" height="24"></span></div>
        <div class="cn__core">
          <div class="cn__card">
            <div class="cn__head"><img src="/logo.png" alt="" width="44" height="44"><div><b>Kairav Studio</b><span>{{ $t('Software and IoT') }}</span></div></div>
            <ul class="cn__cells">
              <li><svg class="ic ic-svg ic-20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg><span>{{ $t('Website') }}</span></li>
              <li><svg class="ic ic-svg ic-20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/></svg><span>{{ $t('Integration') }}</span></li>
              <li><svg class="ic ic-svg ic-20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/></svg><span>AI</span></li>
              <li><svg class="ic ic-svg ic-20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg><span>IoT</span></li>
            </ul>
            <p class="cn__open"><span class="cn__dot" aria-hidden="true"></span>{{ $t('Taking on new projects') }}</p>
          </div>
          <p class="cn__note">{{ $t('Kairav developers, and the services we often connect to your project: WhatsApp, Telegram, Google, databases, and AI models.') }}</p>
        </div>
      </div>
    </div></div>
  </section>

  <section class="section statement" id="tentang" data-moment="word-highlight" :aria-label="$t('About Kairav Studio')">
    <div class="wrap">
      <p class="t-label">{{ $t('About Kairav Studio') }}</p>
      <i18n-t keypath="Kairav Studio is a team of developers who build software and IoT devices {strong}. Each project is handled by the member whose skills fit it best, and you know who is doing the work." tag="p" class="mo-wh__text"><template #strong><strong>{{ $t('from planning to release') }}</strong></template></i18n-t>
    </div>
  </section>

  <section class="section" id="layanan" aria-labelledby="layanan-h">
    <div class="wrap">
      <div class="feat-head">
        <span class="pill">{{ $t('Services') }}</span>
        <h2 id="layanan-h">{{ $t('What we can do') }}</h2>
      </div>
      <div class="bento">
        <article class="b-card b-a">
          <h3>{{ $t('Websites and landing pages') }}</h3>
          <p>{{ $t('Company profiles, campaign landing pages, or web apps that open quickly and that you can easily update yourself.') }}</p>
          <div class="b-art sv-web" aria-hidden="true">
            <div class="sv-browser">
              <div class="sv-top"><i></i><i></i><i></i><span class="sv-url">{{ $t('yourname.com') }}</span></div>
              <div class="sv-page">
                <span class="sv-logo"></span>
                <span class="sv-h" style="--w:78%;--d:0s"></span>
                <span class="sv-h" style="--w:56%;--d:.25s"></span>
                <span class="sv-cta">{{ $t('Start') }}</span>
                <div class="sv-tiles"><i style="--d:0s"></i><i style="--d:.12s"></i><i style="--d:.24s"></i></div>
              </div>
            </div>
            <svg class="sv-cursor" viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z"/></svg>
          </div>
        </article>
        <article class="b-card b-b">
          <h3>{{ $t('System integration') }}</h3>
          <p>{{ $t('Connects the apps you already use, from payments to customer data, so nobody types the data in twice.') }}</p>
          <div class="b-art sv-int" aria-hidden="true">
            <svg class="sv-int__lines" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M36 22 C47 22 47 50 56 50"/><path d="M36 50 H56"/><path d="M36 78 C47 78 47 50 56 50"/><path d="M68 50 H76"/>
              <path class="sv-flow" pathLength="100" style="--d:0s" d="M36 22 C47 22 47 50 56 50"/>
              <path class="sv-flow" pathLength="100" style="--d:.7s" d="M36 50 H56"/>
              <path class="sv-flow" pathLength="100" style="--d:1.4s" d="M36 78 C47 78 47 50 56 50"/>
              <path class="sv-flow" pathLength="100" style="--d:.35s" d="M68 50 H76"/>
            </svg>
            <span class="sv-app" style="--y:22%"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>{{ $t('Payments') }}</span>
            <span class="sv-app" style="--y:50%"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>{{ $t('Customers') }}</span>
            <span class="sv-app" style="--y:78%"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>{{ $t('Stock') }}</span>
            <span class="sv-hub">API</span>
            <span class="sv-dash"><i style="--h:40%;--d:0s"></i><i style="--h:75%;--d:.2s"></i><i style="--h:55%;--d:.4s"></i><i style="--h:90%;--d:.6s"></i></span>
          </div>
        </article>
        <article class="b-card b-c">
          <h3>{{ $t('AI adoption') }}</h3>
          <p>{{ $t("Chatbots, document summaries, or automated repetitive tasks, built into your team's way of working, not a separate app that rarely gets opened.") }}</p>
          <div class="b-art sv-ai" aria-hidden="true">
            <div class="sv-chat">
              <div class="sv-msg sv-me"><span class="sv-file"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>{{ $t('monthly-report.pdf') }}</span>{{ $t('Summarize this report') }}</div>
              <div class="sv-typing"><i></i><i></i><i></i></div>
              <div class="sv-msg sv-bot">
                <span class="sv-bot__head"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/></svg>{{ $t('Summary') }}</span>
                <span class="sv-line" style="--w:92%;--d:0s"></span><span class="sv-line" style="--w:78%;--d:.15s"></span><span class="sv-line" style="--w:60%;--d:.3s"></span>
              </div>
              <div class="sv-act"><span class="sv-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>{{ $t('Send to the team') }}</span><span class="sv-done"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Sent') }}</span></div>
            </div>
          </div>
        </article>
        <article class="b-card b-d">
          <h3>IoT</h3>
          <p>{{ $t('Sensors and devices that send data to a dashboard, so you can keep an eye on conditions in the field from afar.') }}</p>
          <div class="b-art sv-iot" aria-hidden="true">
            <div class="sv-dev"><span class="sv-ping"></span><span class="sv-ping" style="--d:1s"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg></div>
            <div class="sv-mon">
              <div class="sv-mon__head"><span>{{ $t('Warehouse temperature') }}</span><span class="sv-live"><i></i>{{ $t('Live') }}</span></div>
              <b class="sv-val">{{ $n(27.4) }}<small>°C</small></b>
              <svg class="sv-spark" viewBox="0 0 120 36" preserveAspectRatio="none"><path class="sv-spark__area" d="M0 26 L15 22 L30 24 L45 14 L60 18 L75 10 L90 15 L105 8 L120 12 V36 H0Z"/><path class="sv-spark__line" pathLength="100" d="M0 26 L15 22 L30 24 L45 14 L60 18 L75 10 L90 15 L105 8 L120 12"/></svg>
            </div>
          </div>
        </article>
        <div class="b-pair">
        <article class="b-card b-e">
          <div class="b-art b-art--ai sv-tools" aria-hidden="true">
            <span class="b-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/></svg>{{ $t('Connected') }}</span>
            <div class="b-ais"><span class="b-ai"><img src="/kit/icons/whatsapp.svg" alt="" width="18" height="18"></span><span class="b-ai"><img src="/kit/icons/telegram.svg" alt="" width="18" height="18"></span><span class="b-ai"><img src="/kit/icons/google.svg" alt="" width="18" height="18"></span><span class="b-ai"><img src="/kit/icons/database.svg" alt="" width="18" height="18"></span></div>
          </div>
          <div><h3>{{ $t('Connected to your services') }}</h3><p>{{ $t('The WhatsApp, Telegram, Google, and databases you already use get connected to the new system too.') }}</p></div>
        </article>
        <article class="b-card b-f">
          <div class="b-art sv-hand" aria-hidden="true">
            <span class="sv-check" style="--d:0s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Source code') }}</span>
            <span class="sv-check" style="--d:.5s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Server access') }}</span>
            <span class="sv-check" style="--d:1s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Guide') }}</span>
          </div>
          <div><h3>{{ $t('Full handover') }}</h3><p>{{ $t('The source code, server access, and guide are handed over, so the project stays yours.') }}</p></div>
        </article>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="setelah-rilis" aria-labelledby="rilis-h">
    <div class="wrap">
      <div class="feat-head">
        <span class="pill">{{ $t('After launch') }}</span>
        <h2 id="rilis-h">{{ $t('The project is done, and you choose the next step') }}</h2>
        <p class="pj-lead">{{ $t('Not every project needs the same care. Pick the one that fits best, and switch if your needs change.') }}</p>
      </div>
      <ul class="rl" role="list">
        <li class="rl__item">
          <span class="rl__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span>
          <span class="rl__tag">{{ $t('Maintenance') }}</span>
          <h3>{{ $t('We look after it') }}</h3>
          <p>{{ $t('We watch the server, keep the software up to date, and fix problems regularly. You focus on your business.') }}</p>
        </li>
        <li class="rl__item">
          <span class="rl__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg></span>
          <span class="rl__tag">{{ $t('Handover') }}</span>
          <h3>{{ $t('Hands off') }}</h3>
          <p>{{ $t('We hand over the code, server access, and guide. Your team carries on alone, with no ties to us.') }}</p>
        </li>
        <li class="rl__item">
          <span class="rl__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>
          <span class="rl__tag">{{ $t('As needed') }}</span>
          <h3>{{ $t('Call us for fixes') }}</h3>
          <p>{{ $t('No monthly contract. If something breaks or slows down, contact us and we take care of it.') }}</p>
        </li>
        <li class="rl__item">
          <span class="rl__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg></span>
          <span class="rl__tag">{{ $t('As needed') }}</span>
          <h3>{{ $t('Call us for new features') }}</h3>
          <p>{{ $t('Your system already runs and needs more features? We build them on top of the code you have.') }}</p>
        </li>
        <li class="rl__item">
          <span class="rl__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/></svg></span>
          <span class="rl__tag">{{ $t('Deployment') }}</span>
          <h3>{{ $t('Runs on your own server') }}</h3>
          <p>{{ $t('The app is set up on your own hosting or server, so the data and the access stay in your hands.') }}</p>
        </li>
        <li class="rl__item">
          <span class="rl__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg></span>
          <span class="rl__tag">{{ $t('Flexible') }}</span>
          <h3>{{ $t('You can switch') }}</h3>
          <p>{{ $t('Start with us looking after it, then go hands off when your team is ready. Or the other way around.') }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="section g2" id="anggota" aria-labelledby="anggota-h">
    <div class="wrap">
      <div>
        <div class="section-head">
          <h2 id="anggota-h">{{ $t('The people who work on your project.') }} <span class="muted">{{ $t('Click a name to see their profile.') }}</span></h2>
        </div>
        <div class="wall" role="img" :aria-label="$t('GitHub profile photos of Kairav Studio developers')">
          <img v-for="m in members" :key="m.handle" :src="avatar(m)" :alt="$t('GitHub profile photo of {name}', { name: m.name })" width="160" height="160" loading="lazy">
        </div>
      </div>
      <div class="grid">
        <ul class="rows span-6">
          <li v-for="m in rowsA" :key="m.handle"><a class="member" :href="localePath(`/teams/${m.handle.toLowerCase()}`)"><span class="rows__name">{{ m.name }}<small>{{ $t(m.role ?? 'Developer') }}</small></span></a></li>
        </ul>
        <ul class="rows span-6 start-7">
          <li v-for="m in rowsB" :key="m.handle"><a class="member" :href="localePath(`/teams/${m.handle.toLowerCase()}`)"><span class="rows__name">{{ m.name }}<small>{{ $t(m.role ?? 'Developer') }}</small></span></a></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section" id="karya" aria-labelledby="karya-h">
    <div class="wrap">
      <div class="feat-head">
        <span class="pill">{{ $t('Projects') }}</span>
        <h2 id="karya-h">{{ $t('Projects we have worked on') }}</h2>
        <p class="pj-lead">{{ $t("Examples of the Kairav team's work, with demos you can open yourself.") }}</p>
      </div>
      <div class="pj-grid">
        <a v-for="(p, i) in projects.slice(0, 8)" :key="p.slug" class="pj" :class="size[i]" :href="p.demo || localePath(`/works/${p.slug}`)">
          <div class="pj__media"><img :src="p.img" :alt="$t('Home page of {title}', { title: p.title })" loading="lazy"><span class="pj__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></div>
          <div class="pj__body">
            <div class="pj__meta"><span class="pj__chip">{{ $t(p.kind) }}</span><span>{{ $t(p.status) }} · {{ p.year }}</span></div>
            <h3>{{ p.title }}</h3>
            <p>{{ $t(p.summary) }}</p>
            <div class="pj__team"><span class="pj__avs"><img v-for="m in team(p)" :key="m.handle" :src="avatar(m)" alt="" width="24" height="24"></span>{{ Object.keys(p.roles).join(', ') }}</div>
          </div>
        </a>
        <a class="pj pj--yours" :class="inviteSize" :href="`mailto:${site.email}`">
          <div class="pj__media"><span class="pj__plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></div>
          <div class="pj__body">
            <div class="pj__meta"><span class="pj__chip">{{ $t('Next') }}</span><span>{{ $t('Your project') }}</span></div>
            <h3>{{ $t('A place for your project') }}</h3>
            <p>{{ $t('Tell us by email what you want to build. We reply with follow-up questions and the first steps.') }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="section" id="faq" aria-labelledby="faq-h">
    <div class="wrap kfaq">
      <div class="kfaq__head">
        <span class="pill">FAQ</span>
        <h2 id="faq-h">{{ $t('Frequently asked questions') }}</h2>
        <p>{{ $t('Things people usually ask before starting a project. You can send other questions by email.') }}</p>
      </div>
      <div class="kfaq__list">
        <details v-for="(f, i) in faq" :key="f.q" class="kfaq__item" :open="i === 0">
          <summary>{{ $t(f.q) }}<span class="kfaq__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></summary>
          <p>{{ $t(f.a) }}</p>
        </details>
        <details class="kfaq__item">
          <summary>{{ $t('How do I get started?') }}<span class="kfaq__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></summary>
          <i18n-t keypath="Send an email to {email}: what you want to build, who it is for, and when you need it." tag="p"><template #email><a :href="`mailto:${site.email}`">{{ site.email }}</a></template></i18n-t>
        </details>
      </div>
    </div>
  </section>
</main>
</template>
