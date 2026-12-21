// tentang.html: Kaikai adapts.
// 1. The service chips in #bunglon set the page's --kk-hue / --kk-glow: every Kaikai on the page turns that colour.
//    Without a pick the colours cycle on their own every 3.5 s; a click or hover on a chip takes over.
// 2. Past #bunglon Kaikai climbs a branch on the nearest edge. Picked up, it hangs from where it was grabbed and
//    swings with the pointer and settles on the nearest side. The × tucks Kaikai against that edge until tapped.
//    Entering a section it says one line for that section (once each).
(() => {
  const root = document.documentElement
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')

  // ---- colours
  const chips = [...document.querySelectorAll('.ab-chip')]
  let picked = false, turn = 0
  const paint = chip => {
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)))
    root.style.setProperty('--kk-hue', chip.dataset.hue)
    root.style.setProperty('--kk-glow', chip.dataset.glow)
  }
  const presenter = document.querySelector('#bunglon kv-mascot')
  const responses = ['hop', 'step', 'look', 'dance']
  chips.forEach((chip, i) => {
    chip.addEventListener('click', () => {
      picked = true
      turn = i
      paint(chip)
      presenter?.playGesture?.(responses[i] ?? 'present')
    })
    chip.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { picked = true; turn = i; paint(chip) } })
  })
  if (chips.length) setInterval(() => {
    if (picked || reduced.matches || document.hidden) return
    turn = (turn + 1) % chips.length; paint(chips[turn])
  }, 3500)

  // ---- floating Kaikai
  const section = document.querySelector('#bunglon .ab-chameleon')
  const big = section?.querySelector('kv-mascot svg')
  if (!big) return
  let peeking = false
  try {
    // A previous version dismissed Kaikai for the tab. Make those sessions recoverable too.
    peeking = ['peek', 'off'].includes(sessionStorage.getItem('kaikai-float'))
  } catch { /* Private storage. */ }

  // Select the airborne limbs from the same illustration. Keep its face and colour controls.
  const svg = big.cloneNode(true)
  prepareKaikaiFlight(svg)
  const wrap = document.createElement('div')
  wrap.className = 'kv-float'
  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'kv-float__close'
  close.textContent = '×'
  close.setAttribute('aria-label', kvT('Sembunyikan Kaikai di tepi layar'))
  const kai = document.createElement('kv-mascot')
  kai.dataset.chatter = 'growl'
  kai.dataset.pose = 'fly'
  const bubble = document.createElement('p')
  bubble.className = 'kv-bubble'
  bubble.setAttribute('role', 'status')
  const button = document.createElement('button')
  button.type = 'button'
  button.disabled = true
  const greeting = kvT('Sapa Kaikai. Seret atau gunakan tombol panah untuk memindahkan.')
  button.setAttribute('aria-label', greeting)
  button.append(svg)
  // The two small hands stay on the screen edge as Kaikai looks around.
  const ns = 'http://www.w3.org/2000/svg'
  const hands = document.createElementNS(ns, 'svg')
  hands.setAttribute('class', 'kv-float__hands')
  hands.setAttribute('aria-hidden', 'true')
  hands.setAttribute('viewBox', '0 0 32 148')
  for (const y of [1, 113]) {
    const grip = document.createElementNS(ns, 'path')
    grip.setAttribute('transform', `translate(0 ${y})`)
    grip.setAttribute('d', 'M-3 2H14C24 2 26 10 20 12C32 11 32 22 20 22C25 27 19 32 12 32H-3 M20 12H12 M20 22H11')
    grip.setAttribute('stroke', '#102328')
    grip.setAttribute('stroke-width', '3.5')
    grip.setAttribute('stroke-linecap', 'round')
    grip.setAttribute('fill', '#70e262')
    hands.append(grip)
  }
  // Author the pose once, from the lower left. Only the limbs and branch
  // mirror at the other edge so eye tracking stays in screen coordinates.
  const body = svg.querySelector('[data-part="body"]')
  const lower = document.createElementNS(ns, 'g')
  lower.setAttribute('class', 'kk-lower')
  body.prepend(lower)
  for (const part of ['tail', 'feet', 'torso', 'wave']) {
    lower.append(body.querySelector(`[data-part="${part}"]`))
  }
  const perch = document.createElementNS(ns, 'g')
  perch.setAttribute('class', 'kk-perch')
  // Contact points are on the centre line of the wood. Fingers wrap over
  // the front edge, with the palms angled along the local slope.
  const grasp = (x, y, angle) => `<g transform="translate(${x} ${y}) rotate(${angle})">
    <path fill="#68de62" d="M-47 8 Q-50 -39 -18 -41 Q2 -52 21 -41 C48 -42 52 -9 44 16 Q40 36 23 30 Q11 49 -8 36 Q-30 44 -34 27 Q-48 28 -47 8Z"/>
    <path fill="#20995e" stroke="none" d="M-41 2 Q-9 24 41 4 Q38 31 22 23 Q10 43 -7 30 Q-27 37 -30 21 Q-41 21 -41 2Z"/>
    <path fill="none" stroke-width="7" d="M-9 35 Q-16 24 -13 -5 M23 29 Q16 18 19 -6"/>
    <path fill="none" stroke="#c5f77b" stroke-width="9" d="M-30 -18 Q-23 -29 -9 -29"/>
  </g>`
  const limb = (d, shine) => `<path d="${d}" stroke-width="76"/>
    <path d="${d}" stroke="#55cf62" stroke-width="55"/>
    <path d="${shine}" stroke="#bdf680" stroke-width="9"/>`
  perch.innerHTML = `
    <g class="kk-skin" data-touch="feet" fill="none" stroke="#102328">
      ${limb('M191 600 Q82 616 98 747', 'M133 643 Q109 663 110 693')}
      ${limb('M347 595 C458 662 355 772 230 662', 'M373 646 Q393 682 343 700')}
    </g>
    <g class="kv-float__branch" pointer-events="none" stroke="#102328" stroke-width="10">
      <path fill="#96562f" d="M-296 936 Q-94 842 80 714 L211 633 L352 537 L501 434 Q579 377 633 345 Q649 341 649 359 Q549 454 388 589 L249 691 L118 777 Q-81 914 -259 1042Z"/>
      <path fill="none" stroke="#dc9955" stroke-width="13" d="M-238 927 Q-44 825 94 734 L227 648 L362 555 L503 449 L611 371"/>
      <path fill="none" stroke="#643b27" stroke-width="10" d="M-151 952 L-67 901 M-72 885 L3 831 M146 731 L193 701 M276 648 L323 615 M416 542 L466 502"/>
      <path fill="#985c31" stroke-width="7" d="M571 403 Q622 384 664 407 Q681 414 680 400 Q639 369 605 372"/>
      <path fill="#70dc62" d="M620 363 Q603 281 696 267 Q704 341 620 363Z"/>
      <path fill="#25a465" d="M659 396 Q727 375 750 442 Q681 460 659 396Z"/>
      <path fill="none" stroke="#185340" stroke-width="7" d="M620 363 L655 319 M659 396 L700 417"/>
    </g>
    <g class="kk-skin" fill="none" stroke="#102328" stroke-width="10">
      <g data-touch="feet">${grasp(98,747,-33)}${grasp(230,662,-35)}</g>
      <g data-touch="torso">
        ${limb('M174 467 C135 568 249 574 369 563', 'M180 506 Q186 550 258 552')}
        ${grasp(369,563,-36)}
      </g>
      <g data-touch="wave">
        <g data-part="reach">
          ${limb('M361 470 Q437 515 510 452', 'M399 475 Q437 488 475 460')}
          <g transform="translate(510 452)">
            <g data-part="fist">${grasp(0,0,-39)}</g>
            <g data-part="palm" opacity="0">
              <path fill="#68de62" d="M-33 15 Q-49 -1 -54 -34 C-59 -54 -39 -61 -31 -41 L-23 -25 L-23 -71 C-22 -96 7 -94 7 -72 L9 -31 L33 -66 C46 -86 69 -67 55 -47 L35 -15 L63 -27 C85 -35 96 -11 74 0 L24 26 Q-8 41 -33 15Z"/>
              <path stroke="#20995e" stroke-width="10" d="M-12 19 Q5 26 27 12"/>
              <path stroke="#c5f77b" stroke-width="8" d="M-9 -64 L-9 -40"/>
            </g>
          </g>
        </g>
      </g>
    </g>`
  svg.append(perch)
  kai.append(bubble, button)
  wrap.append(close, kai, hands)
  document.body.append(wrap)

  let state = { side: 'r', y: innerHeight * 0.68 }
  try {
    const saved = JSON.parse(localStorage.getItem('kaikai-float'))
    if (['l', 'r'].includes(saved?.side) && Number.isFinite(saved.y)) state = saved
  } catch { /* Use the default position if storage is unavailable or invalid. */ }
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
  let minY, maxY, right, edge, width
  function measure() {
    edge = 14
    width = wrap.offsetWidth
    right = root.clientWidth - width - edge
    maxY = innerHeight - wrap.offsetHeight - (root.clientWidth < 640 ? 92 : 24)
    minY = Math.min(190, Math.max(24, maxY))
  }
  const lean = () => peeking ? (state.side === 'l' ? 65 : -65) : 0
  function place(save = false) {
    state.y = clamp(state.y, minY, maxY)
    wrap.dataset.side = state.side
    const facing = state.side === 'r' ? 'translate(550 0) scale(-1 1)' : ''
    lower.setAttribute('transform', facing)
    perch.setAttribute('transform', facing)
    const inset = peeking ? -width * .60 : edge
    wrap.style.translate = `${state.side === 'l' ? inset : right + edge - inset}px ${state.y}px`
    if (save) {
      try { localStorage.setItem('kaikai-float', JSON.stringify(state)) } catch { /* In-memory only. */ }
    }
  }

  // Keep the flight pose while crossing the page. Mount the branch only
  // once its base is anchored to the new edge, even after rapid key presses.
  let landing = 0
  function dock(save = false) {
    const id = ++landing
    place(save)
    const slide = wrap.getAnimations().find(animation => animation.transitionProperty === 'translate')
    wrap.classList.toggle('is-landing', Boolean(slide))
    if (!slide) return
    const settle = () => {
      if (landing === id) wrap.classList.remove('is-landing')
    }
    slide.finished.then(settle, settle)
  }

  // Use pointer capture from the initial press so even fast swipes end reliably.
  let press, dragging = false, swallow = false, frame = 0, last = 0, holdTimer
  let angle = lean(), velocity = 0, push = 0, pull = 0
  function swing(now) {
    const dt = Math.min(0.032, (now - last) / 1000)
    last = now
    // Gravity pulls the centre of mass below the grip. Carrying it sideways
    // adds a temporary deflection, with less damping while suspended.
    const target = dragging ? clamp(press.hang + push, -32, 32) : lean()
    velocity += ((target - angle) * 160 - velocity * (dragging ? 13 : 22)) * dt
    angle += velocity * dt
    push *= Math.exp(-dt * 9)
    pull *= Math.exp(-dt * 10)
    if (dragging) button.style.setProperty('--pull', pull.toFixed(3))
    const moving = dragging || Math.abs(velocity) > 0.1 || Math.abs(angle - target) > 0.05
    wrap.style.setProperty('--swing', (moving ? angle : target).toFixed(2) + 'deg')
    frame = moving ? requestAnimationFrame(swing) : 0
  }
  function kick() {
    if (reduced.matches) {
      cancelAnimationFrame(frame)
      frame = velocity = 0
      angle = dragging ? 0 : lean()
      wrap.style.setProperty('--swing', angle + 'deg')
    } else if (!frame) {
      last = performance.now()
      frame = requestAnimationFrame(swing)
    }
  }
  function lift() {
    if (!press || dragging) return
    clearTimeout(holdTimer)
    dragging = true
    push = pull = 0
    wrap.style.setProperty('--pivot', `${press.dx}px ${press.dy}px`)
    wrap.classList.add('is-dragging')
    kai.setHeld(true)
    kick()
  }
  button.addEventListener('pointerdown', event => {
    if (peeking || !event.isPrimary || event.button !== 0 || press) return
    const box = wrap.getBoundingClientRect()
    swallow = false
    press = { id: event.pointerId, x: event.clientX, y: event.clientY, left: box.left, top: box.top,
      hang: clamp((.47 - (event.clientX - box.left) / box.width) * 55, -21, 21),
      lastY: event.clientY, moved: false,
      dx: event.clientX - box.left, dy: event.clientY - box.top, lastX: event.clientX, at: event.timeStamp }
    // Capture on the touched SVG part to preserve per-part click reactions.
    event.target.setPointerCapture(event.pointerId)
    // A tap still activates the touched part. Holding lifts without moving.
    holdTimer = setTimeout(lift, 150)
  })
  button.addEventListener('pointermove', event => {
    if (!press || event.pointerId !== press.id) return
    if (!press.moved) {
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) < 5) return
      press.moved = true
      lift()
    }
    const elapsed = Math.max(8, event.timeStamp - press.at)
    push = clamp(18 * (event.clientX - press.lastX) / elapsed, -36, 36)
    pull = clamp(.065 * (press.lastY - event.clientY) / elapsed, -.06, .12)
    press.lastX = event.clientX
    press.lastY = event.clientY
    press.at = event.timeStamp
    press.left = clamp(event.clientX - press.dx, edge, right)
    press.top = clamp(event.clientY - press.dy, minY, maxY)
    wrap.style.translate = `${press.left}px ${press.top}px`
  })
  function release(event) {
    if (!press || (event && event.pointerId !== press.id)) return
    clearTimeout(holdTimer)
    if (dragging) {
      const dropped = event?.type === 'pointerup' && press.moved
      if (dropped) state = { side: press.left < (edge + right) / 2 ? 'l' : 'r', y: press.top }
      dragging = false
      swallow = true
      wrap.classList.remove('is-dragging')
      wrap.style.removeProperty('--pivot')
      button.style.removeProperty('--pull')
      kai.setHeld(false)
      dock(dropped)
      kick()
      if (dropped) kai.speak?.('Hup! Aku di sini.', 'land')
    }
    press = null
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(type, release)
  const cancelLift = () => release()
  addEventListener('blur', cancelLift)
  button.addEventListener('click', event => {
    if (peeking) {
      event.preventDefault()
      event.stopImmediatePropagation()
      setPeek(false)
      return
    }
    if (swallow && event.detail) {
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    swallow = false
  }, true)
  button.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !peeking) {
      setPeek(true)
      return
    }
    if (peeking) return
    if (press) return
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
    event.preventDefault()
    if (event.key === 'ArrowLeft') state.side = 'l'
    if (event.key === 'ArrowRight') state.side = 'r'
    if (event.key === 'ArrowUp') state.y -= 32
    if (event.key === 'ArrowDown') state.y += 32
    dock(true)
    kai.playGesture?.('glide')
    kick()
  })

  const band = document.querySelector('.kv-band kv-mascot')
  const lines = [
    [document.getElementById('mulai'), kvT('Mulai dari mana pun, kami sesuaikan.')],
    [document.querySelector('.kv-cta'), kvT('Punya ide? Ceritakan lewat email, ya.')],
  ].filter(([el]) => el)
  const said = new Set()
  function watch() {
    const on = big.getBoundingClientRect().bottom <= 0 && (!band || band.getBoundingClientRect().top >= innerHeight)
    if (wrap.classList.contains('is-on') !== on) {
      if (!on) release()
      wrap.classList.toggle('is-on', on)
      wrap.inert = !on
      if (on && !peeking) {
        kai.playGesture?.('glide')
        kick()
      }
    }
    if (!on || peeking || press) return
    for (const [el, text] of lines) {
      if (said.has(el)) continue
      const r = el.getBoundingClientRect()
      if (r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4) {
        said.add(el)
        if (root.clientWidth >= 1024 && innerHeight > 510) kai.speak?.(text, 'wave')
      }
    }
  }
  function resize() {
    release()
    measure()
    place()
    watch()
  }
  function setPeek(active, initial = false) {
    release()
    peeking = active
    swallow = false
    wrap.classList.toggle('is-peeking', active)
    close.hidden = active
    button.setAttribute('aria-label', active ? kvT('Tampilkan kembali Kaikai') : greeting)
    kai.setPeeking(active ? state.side : null)
    if (initial || active) place()
    else dock()
    kick()
    if (initial) return
    try {
      if (active) sessionStorage.setItem('kaikai-float', 'peek')
      else sessionStorage.removeItem('kaikai-float')
    } catch { /* The control still works without session storage. */ }
    button.focus({ preventScroll: true })
  }
  close.addEventListener('click', () => setPeek(true))
  wrap.inert = true
  measure()
  setPeek(peeking, true)
  watch()
  reduced.addEventListener('change', kick)
  addEventListener('scroll', watch, { passive: true })
  addEventListener('resize', resize)
})()
