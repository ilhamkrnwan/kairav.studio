// Scroll reveal (app/assets/css/motion.css). Only blocks that start below the first screen are hidden,
// so nothing already on screen blinks after hydration. The hero keeps its own entrance (motion.js).
const LISTS = '.bento, .rl, .pj-grid, .kfaq__list, .ab-steps, .ab-starts, .kt-ch, .mb-grid'
const TARGETS = [
  `main > section:not(.hero, .ab-hero) > .wrap > :not(${LISTS})`,
  `main > section :is(${LISTS}) > *`,
  'footer .kv-cta > *',
  'footer .kv-band'
].join(', ')

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:suspense:resolve', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver((entries) => {
      const order = new Map<Element | null, number>()
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        const i = order.get(el.parentElement) ?? 0
        order.set(el.parentElement, i + 1)
        el.style.setProperty('--rv-i', String(i))
        el.classList.add('is-rv')
        io.unobserve(el)
      }
    }, { rootMargin: '0px 0px -8% 0px' })

    for (const el of document.querySelectorAll<HTMLElement>(TARGETS)) {
      if (el.getBoundingClientRect().top < innerHeight) continue
      el.dataset.rv = ''
      // done: hand the element back to its own styles (hover lifts, transitions)
      el.addEventListener('animationend', (e) => {
        if (e.target !== el) return
        el.removeAttribute('data-rv')
        el.classList.remove('is-rv')
        el.style.removeProperty('--rv-i')
      })
      io.observe(el)
    }
  })
})
