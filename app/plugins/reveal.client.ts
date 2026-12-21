// Every section enters the way the index hero does (public/kit/motion/motion.js enter()): its heading rises
// line by line out of word masks, then the blocks after it fade up 12px, 60ms apart, on the hero's ease.
// - The first section of a page without a kit hero (.hero[data-enter]) enters on load. motion.css holds it
//   behind the head line's html.m-enter until this runs; past its 700ms safety mark (m-enter-done) CSS
//   has faded it in and it stands.
// - Every other section enters as its blocks scroll in. Only blocks below the first screen wait hidden,
//   so nothing already on screen blinks after hydration.
const LISTS = '.bento, .rl, .pj-grid, .kfaq__list, .ab-steps, .ab-starts, .kt-ch, .mb-grid, .pd__gallery'
const EASE = 'cubic-bezier(.22, 1, .36, 1)'

type Part = { h: HTMLElement | null }
const parts = new Map<Element, Part>()

// the section's blocks in reading order: a box round the heading is opened, a list gives one block per item
function blocks(root: Element, h: HTMLElement | null) {
  const box = root.querySelector(':scope > .wrap') ?? root
  if (box === root && !h) return [root as HTMLElement]
  const out: HTMLElement[] = []
  const take = (el: Element) => {
    if (el === h) return
    if (h && el.contains(h)) return [...el.children].forEach(take)
    if (el.matches(LISTS)) return [...el.children].forEach(c => out.push(c as HTMLElement))
    out.push(el as HTMLElement)
  }
  ;[...box.children].forEach(take)
  return out
}

// the heading's words, each in its own mask, grouped into the lines the browser set them on (motion.js maskWords)
function mask(h: HTMLElement) {
  const own = document.createDocumentFragment()
  own.append(...h.childNodes)
  const copy = own.cloneNode(true) as DocumentFragment
  const words: HTMLElement[] = []
  const walk = (node: Node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 1) return walk(n)
    if (n.nodeType !== 3) return
    const frag = document.createDocumentFragment()
    for (const part of n.textContent!.split(/(\s+)/)) {
      if (!part) continue
      if (/^\s+$/.test(part)) { frag.append(part); continue }
      const w = document.createElement('span'), i = document.createElement('span')
      w.className = 'm-w'; i.className = 'm-w__in'; i.textContent = part
      w.setAttribute('aria-hidden', 'true'); w.append(i); frag.append(w); words.push(w)
    }
    ;(n as ChildNode).replaceWith(frag)
  })
  walk(copy)
  const label = h.hasAttribute('aria-label')
  if (!label) h.setAttribute('aria-label', own.textContent!.replace(/\s+/g, ' ').trim())
  h.append(copy)
  const lines: HTMLElement[][] = []
  let top: number | null = null
  for (const w of words) {
    const t = w.getBoundingClientRect().top
    if (top === null || Math.abs(t - top) > 3) { lines.push([]); top = t }
    lines.at(-1)!.push(w.firstChild as HTMLElement)
  }
  return { lines, restore() { h.replaceChildren(own); if (!label) h.removeAttribute('aria-label') } }
}

// the heading rises; returns when what follows starts (motion.js: as its last line is half way up)
function rise(h: HTMLElement) {
  const m = mask(h)
  h.removeAttribute('data-rv')
  const step = Math.min(80, 240 / Math.max(1, m.lines.length - 1))
  const anims = m.lines.flatMap((ws, k) => ws.map(w => w.animate(
    [{ transform: 'translateY(calc(100% + .2em))' }, { transform: 'none' }],
    { duration: 700, delay: 80 + k * step, easing: EASE, fill: 'both' })))
  Promise.all(anims.map(a => a.finished)).then(m.restore, m.restore)
  return 80 + (m.lines.length - 1) * step + 220
}

function fadeUp(el: HTMLElement, delay: number) {
  const t = { duration: 520, delay, easing: EASE, fill: 'both' as const }
  const anims = [
    el.animate([{ opacity: 0 }, { opacity: 1 }], t),
    // added to whatever transform the block has of its own
    el.animate([{ transform: 'translateY(12px)' }, { transform: 'none' }], { ...t, composite: 'add' })
  ]
  el.removeAttribute('data-rv')
  // done: hand the block back to its own styles (hover lifts, transitions)
  Promise.all(anims.map(a => a.finished)).then(() => anims.forEach(a => a.cancel()), () => {})
}

// what came in together, in reading order: per section its heading first, then its blocks 60ms apart
function play(els: HTMLElement[]) {
  els.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
  const at = new Map<Part, { t: number, k: number }>()
  for (const el of els) {
    const p = parts.get(el)!
    const s = at.get(p) ?? { t: 0, k: 0 }
    if (el === p.h) s.t = rise(el)
    // a line above the heading (a pill) comes with its first line, as in the hero
    else if (p.h && el.compareDocumentPosition(p.h) & Node.DOCUMENT_POSITION_FOLLOWING) fadeUp(el, 40)
    else fadeUp(el, s.t + Math.min(s.k++, 6) * 60)
    at.set(p, s)
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:suspense:resolve', () => {
    const first = document.querySelector('main > section:first-child:not(.hero)')
    const stand = () => first?.classList.add('is-entered')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return stand()

    const io = new IntersectionObserver((entries) => {
      const els = entries.filter(e => e.isIntersecting).map(e => e.target as HTMLElement)
      els.forEach(el => io.unobserve(el))
      if (els.length) play(els)
    }, { rootMargin: '0px 0px -8% 0px' })

    const watch = (root: Element, all: boolean) => {
      const h = root.querySelector<HTMLElement>('h1, h2')
      const p: Part = { h: h && !h.closest(LISTS) ? h : null }
      for (const el of [...(p.h ? [p.h] : []), ...blocks(root, p.h)]) {
        if (!all && el.getBoundingClientRect().top < innerHeight) continue
        el.dataset.rv = ''
        parts.set(el, p)
        io.observe(el)
      }
    }
    const rest = () => {
      for (const root of document.querySelectorAll('main > section:not(.hero, :first-child), footer .kv-cta, footer .kv-band')) watch(root, false)
    }

    if (!first) return rest()
    // the fonts first (a line set in the fallback face breaks elsewhere), 250ms at most, as the kit hero does
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 250))]).then(() => {
      // the safety mark won: CSS is fading it in, and it stands once that is through
      if (document.documentElement.classList.contains('m-enter-done')) setTimeout(stand, 450)
      else { watch(first, true); first.classList.add('is-entering') }
      rest()
    })
  })
})
