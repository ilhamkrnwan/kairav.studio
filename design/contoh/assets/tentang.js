// tentang.html #alur: the steps are an accordion (one open at a time via details[name]).
// Opening a step plays the animated scene under its text; it replays every 7 s while that step stays open and on screen.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const steps = [...document.querySelectorAll('details.ab-step')]
  if (!steps.length) return
  let seen = false
  const play = step => {
    const scene = step.querySelector('.ab-scene')
    if (!scene) return
    scene.classList.remove('is-on')
    void scene.offsetWidth // restart the CSS animations
    scene.classList.add('is-on')
  }
  for (const step of steps) {
    step.addEventListener('toggle', () => {
      if (!step.open) return
      // Browsers without details[name] keep several open: close the others by hand.
      for (const other of steps) if (other !== step && other.open) other.open = false
      play(step)
    })
  }
  new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(document.querySelector('.ab-steps'))
  setInterval(() => {
    const open = steps.find(s => s.open)
    if (open && seen && !document.hidden && !reduced.matches) play(open)
  }, 7000)
  const first = steps.find(s => s.open)
  if (first) play(first)
})()
