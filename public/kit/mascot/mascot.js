// Kaikai's lines on English pages (/en). The site's own copy goes through i18n; these live in the kit.
const KV_EN = {
 "Coba pilih warnaku!": "Try picking my colour!",
 "Halo! Aku Kaikai. Coba klik aku.": "Hi! I'm Kaikai. Try clicking me.",
 "Ada project yang mau dibuat?": "Got a project you want to build?",
 "Website, sistem, AI, atau IoT? Ceritakan lewat email, ya.": "Website, system, AI, or IoT? Tell us by email.",
 "Coba sentuh kacamataku!": "Try touching my glasses!",
 "Ghrrr… ghrrr…": "Ghrrr… ghrrr…",
 "Ghrrr… Kaikai lagi mikir.": "Ghrrr… Kaikai is thinking.",
 "Ghrrr ghrrr… masih di sini, kok.": "Ghrrr ghrrr… still here.",
 "Kedip kiri!": "Left wink!",
 "Kedip kanan!": "Right wink!",
 "Hap! Dapat satu!": "Snap! Got one!",
 "Ini cara kami beradaptasi!": "This is how we adapt!",
 "Tos dulu!": "High five!",
 "Aku lagi manjat!": "I'm climbing!",
 "Aku terbang!": "I'm flying!",
 "Yuk, melangkah bareng!": "Let's walk together!",
 "Ekorku bisa menggulung!": "My tail can curl up!",
 "Hahaha, geli!": "Hahaha, that tickles!",
 "Hmm… lagi cari ide?": "Hmm… looking for ideas?",
 "Sembunyikan Kaikai di tepi layar": "Tuck Kaikai away at the edge of the screen",
 "Sapa Kaikai. Seret atau gunakan tombol panah untuk memindahkan.": "Say hi to Kaikai. Drag or use the arrow keys to move.",
 "Mulai dari mana pun, kami sesuaikan.": "Start from anywhere, we adapt.",
 "Punya ide? Ceritakan lewat email, ya.": "Got an idea? Tell us by email.",
 "Tampilkan kembali Kaikai": "Show Kaikai again"
}
window.kvT = s => (document.documentElement.lang === 'en' && KV_EN[s]) || s

function prepareKaikaiFlight(svg) {
  svg.querySelectorAll('[data-stance="stand"]').forEach(node => node.remove())
  svg.querySelectorAll('[data-stance="fly"]').forEach(node => node.removeAttribute('display'))
  svg.removeAttribute('role')
  svg.removeAttribute('aria-label')
  svg.setAttribute('aria-hidden', 'true')
}

// The tongue and insect share the face's local coordinates, even when Kaikai tilts.
function makeSnackScene(face) {
  const draw = (parent, tag, attrs) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value)
    parent.append(node)
    return node
  }
  const scene = draw(face, 'g', { 'aria-hidden': 'true', 'pointer-events': 'none', 'data-snack': '' })
  const tongue = draw(scene, 'g', {})
  const curve = 'M272 363 C205 366 144 405 47 352'
  for (const [stroke, width] of [['#102328', 28], ['#ff777f', 17]]) {
    draw(tongue, 'path', { d: curve, fill: 'none', stroke, 'stroke-width': width })
  }
  draw(tongue, 'ellipse', { cx: 47, cy: 352, rx: 21, ry: 16, fill: '#ff777f', stroke: '#102328', 'stroke-width': 6 })
  const bug = draw(scene, 'g', { stroke: '#102328', 'stroke-width': 5 })
  const wings = draw(bug, 'g', { fill: '#ecfffd' })
  draw(wings, 'path', { d: 'M0 -4 C-42 -17 -22 -48 -4 -25 L0 -4 C6 -50 41 -27 19 -13 Z' })
  draw(bug, 'ellipse', { cx: 0, cy: 0, rx: 17, ry: 13, fill: '#102328' })
  draw(bug, 'circle', { cx: 9, cy: -3, r: 7, fill: '#fffdf1', stroke: 'none' })
  draw(bug, 'circle', { cx: 12, cy: -3, r: 3, fill: '#102328', stroke: 'none' })
  return {
    scene,
    paint(t) {
      // The insect hovers, the tongue shoots out, then both retract together.
      const approach = smoothStep(t / 1.08)
      const reach = smoothStep((t - 1) / .15) * (1 - smoothStep((t - 1.23) / .32))
      const retreat = t < 1.15 ? 1 : reach
      const dx = (1 - approach) * (10 + 12 * Math.sin(9 * t))
      const dy = (1 - approach) * (-150 + 31 * Math.sin(13 * t))
      const scale = smoothStep(t / .16) * (1 - smoothStep((t - 1.39) / .16))
      tongue.setAttribute('transform', `translate(272 363) scale(${reach}) translate(-272 -363)`)
      bug.setAttribute('transform', `translate(${272 - 225 * retreat + dx} ${363 - 11 * retreat + dy}) scale(${scale})`)
      wings.setAttribute('transform', `scale(1 ${.7 + .28 * Math.sin(t * 51)})`)
    }
  }
}

function smoothStep(n) {
  const p = Math.max(0, Math.min(1, n))
  return p * p * (3 - 2 * p)
}

// The floating pose uses shoulder/hip-local coordinates, mirrored for each side.
// Each key holds elbow/knee x,y, wrist/ankle x,y, palm angle and finger spread.
function makeSearchingLimbs(parts, freeArm) {
  const arm = [
    [80, 84, 40, 14, -118, .15],
    [111, 46, 158, -39, -58, .84],
    [106, -29, 177, -118, -62, 1],
    [114, 7, 202, -41, -20, .38],
    [89, 72, 167, 113, 38, .94],
    [28, 105, -61, 65, -68, .14]
  ]
  const leg = [
    [92, -6, 54, 68, 3, .28],
    [88, 39, 86, 126, 42, 1],
    [42, 81, 33, 169, 67, .9],
    [54, 72, -11, 131, 84, .4],
    [85, 32, 12, 83, 22, .12]
  ]
  // Smooth periodic interpolation preserves momentum through each joint pose.
  function sample(keys, phase, out) {
    const n = keys.length
    const u = (phase % 1) * n
    const i = Math.floor(u), f = u - i
    const a = keys[(i + n - 1) % n], b = keys[i]
    const c = keys[(i + 1) % n], d = keys[(i + 2) % n]
    for (let j = 0; j < out.length; j++) {
      const m = (c[j] - a[j]) / 2, k = (d[j] - b[j]) / 2
      const delta = c[j] - b[j]
      out[j] = b[j] + f * (m + f * (3 * delta - 2 * m - k + f * (m + k - 2 * delta)))
    }
  }

  freeArm?.remove()
  parts.feet.replaceChildren()
  const hands = parts.wave
  hands.dataset.stance = 'fly'
  hands.replaceChildren()
  function limb(parent, side, x, y, contact) {
    const hand = parent === hands
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    group.setAttribute('transform', `translate(${x} ${y}) scale(${side} 1)`)
    group.setAttribute('class', hand ? 'kk-arm' : 'kk-step')
    const green = hand ? '#68de62' : '#55cf62'
    group.innerHTML = `
      <path fill="none" stroke="#102328" stroke-width="${hand ? 74 : 83}"/>
      <path fill="none" stroke="${green}" stroke-width="${hand ? 53 : 62}"/>
      <path fill="none" stroke="#c5f77b" stroke-width="9"/>
      <g>
        <path fill="${green}" stroke="#102328" stroke-width="10"/>
        <path d="M-16 9 Q-10 24 13 20" stroke="#20995e" stroke-width="9" fill="none"/>
      </g>`
    parent.append(group)
    const [outline, skin, shine, palm] = group.children
    const pose = contact.slice()
    const blended = contact.slice()
    function paint([ex, ey, wx, wy, angle, spread]) {
      const curve = `M0 0 L${ex * .58} ${ey * .58} Q${ex} ${ey} ${ex * .58 + wx * .42} ${ey * .58 + wy * .42} L${wx} ${wy}`
      outline.setAttribute('d', curve)
      skin.setAttribute('d', curve)
      shine.setAttribute('d', `M${ex * .48} ${ey * .48 - 11} Q${ex} ${ey - 11} ${ex * .5 + wx * .5} ${ey * .5 + wy * .5 - 11}`)
      palm.setAttribute('transform', `translate(${wx} ${wy}) rotate(${angle})`)
      // Spread three rounded digits on the reach, then curl them into the pad.
      const s = Math.min(1, Math.max(0, spread))
      const tip = 43 + s * (hand ? 48 : 37)
      const gap = 23 + s * (hand ? 36 : 26)
      const outer = 25 + 31 * s
      palm.firstElementChild.setAttribute('d', `M-28 -9
        Q-20 -37 ${outer - 16} ${-gap - 12}
        C${outer + 6} ${-gap - 20} ${outer + 15} ${-gap + 3} ${outer - 2} ${-gap + 12}
        L21 -14 L${tip - 11} -14 Q${tip + 12} 0 ${tip - 11} 14 L21 14
        L${outer - 2} ${gap - 12} C${outer + 15} ${gap - 3} ${outer + 6} ${gap + 20} ${outer - 16} ${gap + 12}
        Q-20 37 -28 9`)
    }
    return (phase, contactWeight, landing) => {
      if (!landing) {
        sample(hand ? arm : leg, phase, pose)
      }
      if (!contactWeight) return paint(pose)
      for (let i = 0; i < pose.length; i++) {
        let delta = contact[i] - pose[i]
        // Use the shorter arc when the wrist crosses 180 degrees.
        if (i === 4) delta -= 360 * Math.round(delta / 360)
        blended[i] = pose[i] + delta * contactWeight
      }
      paint(blended)
      if (!landing) for (let i = 0; i < pose.length; i++) pose[i] = blended[i]
    }
  }
  const leftArm = limb(hands, -1, 183, 471, [8, 96, -186, 92, -165, 0])
  const rightArm = limb(hands, 1, 365, 471, [73, 33, 145, -19, -38, 0])
  const leftLeg = limb(parts.feet, -1, 209, 608, [109, 22, 111, 139, 52, 0])
  const rightLeg = limb(parts.feet, 1, 342, 608, [48, 105, -112, 54, 137, 0])
  return (t, landing = false) => {
    // A quick scramble at lift-off settles into alternating searches.
    const rush = .14 * (1 - Math.exp(-5 * t))
    const reach = t * .73 + rush + .035 * Math.sin(3 * t)
    const step = t * .94 + rush + .045 * Math.sin(4.3 * t)
    const contact = landing ? smoothStep(t / .32) : 1 - smoothStep(t / .16)
    leftArm(reach + .5, contact, landing)
    rightArm(reach, contact, landing)
    leftLeg(step + .21, contact, landing)
    rightLeg(step + .71, contact, landing)
  }
}

// One gesture at a time. Channels blend into the next gesture if a new input interrupts it.
const kaikaiDurations = {
  wave: 1.4, left: .95, right: .95, laugh: 1.28, think: 1.7, tail: 1.65,
  look: 2.15, nod: 1.16, doze: 2.6, glasses: 1.3, dance: 2.04, catch: 2,
  hop: 1.05, step: 1.45, glide: 1.85, land: .9, present: 1.5
}

// A single time-based rig controls the SVG. No player, network or global ticker.
class KairavMascot extends HTMLElement {
  connectedCallback() {
    const button = this.querySelector('button')
    const bubble = this.querySelector('[role="status"]')
    const parts = Object.fromEntries(Array.from(this.querySelectorAll('[data-part]'),
      node => [node.dataset.part, node]))
    const sides = ['left', 'right']
    const required = ['body', 'head', 'wave', 'tail', 'face', 'mouth', 'glasses',
      ...sides.flatMap(side => [side, 'pupil-' + side, 'wink-' + side])]
    if (!button || !bubble || required.some(key => !parts[key])) {
      console.error('Kairav mascot is missing required artwork or controls.')
      return
    }

    const controller = new AbortController()
    const { signal } = controller
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const fallback = bubble.textContent
    const full = Boolean(parts.feet)
    const flying = this.dataset.pose === 'fly'
    const climbing = Boolean(parts.reach && parts.palm && parts.fist)
    const hello = full ? kvT('Coba pilih warnaku!') : kvT('Halo! Aku Kaikai. Coba klik aku.')
    bubble.textContent = hello
    const lines = [kvT('Ada project yang mau dibuat?'), kvT('Website, sistem, AI, atau IoT? Ceritakan lewat email, ya.'), kvT('Coba sentuh kacamataku!')]
    // Kaikai's idle chatter: every other time it only growls, curling its tail
    const growls = [kvT('Ghrrr… ghrrr…'), kvT('Ghrrr… Kaikai lagi mikir.'), kvT('Ghrrr ghrrr… masih di sini, kok.')]
    let idleN = 0, growlN = 0
    let visible = false, hovered = false, line = 0
    let frame = 0, last = 0, time = 0, blinkAt = 2.3
    let pointerX = 0, pointerY = 0, trackUntil = 0, dirty = false
    let targetX = 0, targetY = 0, x = 0, y = 0, lookX = 0, lookY = 0, joy = 0
    let began = -10, reset
    // Idle: the bubble is hidden at rest. It greets once when the mascot first scrolls into view,
    // then speaks up on its own every 14-22 s of visible time, and after a click. Each line stays 3.6 s.
    // data-chatter="growl": no greeting and no sales lines on its own, only the odd growl (the floating Kaikai, whose page speaks for it)
    const compact = matchMedia('(max-width: 1023px), (max-height: 510px)')
    const growlOnly = this.dataset.chatter === 'growl'
    const preview = this.dataset.chatter === 'preview'
    let greeted = growlOnly || preview, idleAt = 16

    const idle = flying
      ? (climbing
          ? ['look', 'wave', 'glide', 'left', 'tail', 'nod', 'wave', 'right']
          : ['glide', 'look', 'wave', 'dance', 'left', 'tail', 'nod', 'right'])
      : full
        ? ['step', 'catch', 'dance', 'look', 'hop', 'glasses', 'present', 'doze', 'tail', 'left', 'nod']
        : ['glasses', 'look', 'catch', 'nod', 'right', 'dance', 'tail', 'doze', 'laugh', 'wave']
    const legs = climbing ? [] : [this.querySelector('.kk-leg-l'), this.querySelector('.kk-leg-r')]
    const freeArm = parts.torso?.querySelector('[data-stance="fly"]')
    const search = climbing ? makeSearchingLimbs(parts, freeArm) : null
    if (search) search(.24)
    const shadow = this.querySelector('ellipse[data-stance="stand"]')
    const rest = {
      tilt: 0, nod: 0, turn: 0, arm: 0, curl: 0, sway: 0, squash: 0,
      step: 0, lift: 0, glasses: 0, winkL: 0, winkR: 0, gaze: 0, gazeY: 0,
      split: 0, focus: 0, smile: 0, kick: 0, surprise: 0, hang: 0, reach: 0
    }
    const pose = { ...rest }, goal = { ...rest }
    const channels = Object.keys(rest)
    let gesture = '', started = 0, nextMove = 3.5, idleIndex = 0, snack
    let held = false, peekSide = null
    function play(name) {
      if (held || peekSide || reduced.matches || !Object.hasOwn(kaikaiDurations, name)) return
      gesture = name
      started = time
      nextMove = time + kaikaiDurations[name] + 1.7 + Math.random() * 1.6
    }
    this.playGesture = name => {
      greeted = true
      play(name)
    }
    if (flying) this.setPeeking = side => {
      if (peekSide === side) return
      peekSide = side
      clearTimeout(reset)
      bubble.classList.remove('is-on')
      gesture = ''
      began = -10
      started = time
      idleAt = time + 16
      if (!side) play('wave')
    }
    if (flying) this.setHeld = active => {
      if (held === active) return
      held = active
      this.classList.toggle('is-held', held)
      if (held) {
        clearTimeout(reset)
        bubble.classList.remove('is-on')
        if (climbing) climb(0, 0)
        gesture = ''
        started = time
        began = -10
      } else {
        play('land')
        idleAt = time + 16
      }
    }

    function animatePose(dt) {
      const t = time - started
      const progress = gesture ? t / kaikaiDurations[gesture] : 1
      if (progress >= 1) gesture = ''
      const arc = Math.sin(Math.PI * Math.min(1, progress))
      const beats = Math.sin(progress * Math.PI * 4) * arc
      const hold = smoothStep(progress * 5) * smoothStep((1 - progress) * 5)
      Object.assign(goal, rest)
      switch (peekSide ? 'peek' : held ? 'held' : gesture) {
        case 'peek': {
          // The face is turned sideways. Local up points into the page.
          const side = peekSide === 'l' ? 1 : -1
          goal.focus = 1
          goal.gaze = side * (trackUntil > time ? y * 15 : 7 * Math.sin(t * 1.6))
          goal.gazeY = -12
          goal.nod = -6 * (1 + Math.sin(t * 2))
          goal.tilt = side * (2 + 3 * Math.sin(t * 1.4))
          break
        }
        case 'held': {
          // Glance up at pickup, then look down and across for a foothold.
          const scan = climbing ? smoothStep((t - .12) / .32) : 0
          const glance = Math.sin(t * 4.6 + .3)
          goal.hang = 1
          goal.focus = 1
          goal.gazeY = -15 + scan * (22 + 7 * Math.cos(t * 5.9))
          goal.gaze = 5 * Math.sin(t * 3) * (1 - scan) + 14 * scan * glance
          goal.surprise = 1 + .2 * Math.exp(-t * 4) - scan * .38
          goal.glasses = 5 + scan * 3
          goal.tilt = 4 * Math.sin(t * 4) + scan * 3 * glance
          goal.nod = scan * (13 + 6 * Math.cos(t * 5.9))
          goal.turn = 10 * scan * glance
          goal.curl = .36 + .2 * Math.sin(t * 5)
          goal.arm = 16 + 5 * Math.sin(t * 8)
          goal.kick = Math.sin(t * 11) * (.7 + .65 * Math.exp(-t * 2))
          break
        }
        case 'left':
        case 'right':
          goal[gesture === 'left' ? 'winkL' : 'winkR'] = hold
          goal.tilt = (gesture === 'left' ? -8 : 8) * arc
          goal.smile = arc
          break
        case 'wave':
          goal.reach = hold
          goal.arm = full ? (beats * 9 - 7 * arc) : beats * 8
          goal.turn = -6 * arc
          goal.tilt = -5 * arc
          goal.smile = arc
          break
        case 'present':
          goal.arm = -14 * arc
          goal.turn = 12 * arc
          goal.tilt = -7 * arc
          goal.focus = arc
          goal.gaze = 18
          break
        case 'look':
          // Each eye scans in a separate direction before converging.
          goal.focus = hold
          goal.split = 16 * Math.sin(t * 4.4)
          goal.gazeY = -9 * Math.sin(t * 3.3)
          goal.tilt = 8 * Math.sin(t * 3) * arc
          break
        case 'think':
          goal.tilt = 10 * arc
          goal.focus = hold
          goal.gaze = 13
          goal.gazeY = -15
          goal.glasses = -5 * arc
          goal.curl = .6 * arc
          break
        case 'glasses':
          goal.glasses = 10 * hold - 15 * smoothStep((progress - .53) * 10) * hold
          goal.nod = 10 * arc
          goal.focus = arc
          goal.gazeY = -13
          goal.winkR = Math.max(0, 1 - Math.abs(t - .81) * 5)
          break
        case 'nod':
          goal.nod = (1 - Math.cos(progress * Math.PI * 4)) * 10
          goal.tilt = -3 * arc
          goal.smile = arc
          break
        case 'laugh':
          goal.winkL = goal.winkR = hold
          goal.nod = 12 * arc * Math.sin(t * 21)
          goal.smile = hold
          goal.squash = .025 * arc * (1 + Math.sin(t * 21))
          goal.arm = 6 * beats
          break
        case 'tail':
          goal.curl = hold
          goal.tilt = -9 * arc
          goal.focus = arc
          goal.gaze = -16
          goal.gazeY = 12
          break
        case 'dance':
          goal.sway = beats
          goal.arm = full ? -11 * beats : 7 * beats
          goal.tilt = -9 * beats
          goal.curl = .6 * arc
          goal.step = beats
          goal.smile = arc
          break
        case 'step':
          goal.step = beats
          goal.sway = .65 * beats
          goal.arm = -12 * beats
          goal.nod = 10 * Math.abs(beats)
          break
        case 'hop': {
          // Anticipation, parabolic flight and landing. Feet and floor shadow remain independent.
          const air = Math.max(0, Math.min(1, (t - .19) / .54))
          goal.lift = 4 * air * (1 - air)
          goal.squash = .09 * Math.max(0, 1 - Math.abs(t - .12) / .1)
            + .08 * Math.max(0, 1 - Math.abs(t - .8) / .12)
          goal.kick = goal.lift
          goal.arm = -14 * goal.lift
          goal.smile = arc
          break
        }
        case 'glide':
          goal.reach = arc * .68
          goal.sway = Math.sin(progress * 2 * Math.PI) * arc
          goal.kick = beats
          goal.arm = beats * 9
          goal.tilt = -8 * goal.sway
          goal.lift = arc * .55
          break
        case 'land':
          goal.squash = .085 * arc
          goal.kick = -arc
          goal.nod = 16 * arc
          goal.winkL = goal.winkR = arc
          break
        case 'doze':
          goal.nod = 19 * hold
          goal.tilt = -11 * hold
          goal.winkL = goal.winkR = hold
          goal.arm = 7 * hold
          goal.squash = .04 * hold
          break
        case 'catch':
          goal.focus = hold
          goal.gaze = -17
          goal.gazeY = -5 + 18 * smoothStep(t)
          goal.tilt = -4 * hold
          goal.surprise = hold
          goal.nod = 10 * Math.sin(t * 8) * arc
          goal.winkL = goal.winkR = Math.max(0, 1 - Math.abs(t - 1.65) * 6)
          break
      }
      if (gesture === 'catch' && t < 1.55) {
        snack ??= makeSnackScene(parts.face)
        snack.paint(t)
      } else if (snack) {
        snack.scene.remove()
        snack = null
      }
      const ease = 1 - Math.exp(-dt / .045)
      for (const key of channels) {
        const d = goal[key] - pose[key]
        pose[key] = Math.abs(d) < .001 ? goal[key] : pose[key] + d * ease
      }
    }

    function say(text, action) {
      if (peekSide) return
      clearTimeout(reset)
      greeted = true
      bubble.textContent = text
      bubble.classList.add('is-on')
      began = time
      play(action)
      idleAt = time + 14 + Math.random() * 8
      reset = setTimeout(() => {
        bubble.classList.remove('is-on')
      }, 3600)
    }

    // Kaikai's voice, made in the browser: only after a click (a user gesture), never on its own.
    let audio
    function growl(times, pitch) {
      try {
        audio ??= new (window.AudioContext || window.webkitAudioContext)()
        if (audio.state === 'suspended') audio.resume()
        const t0 = audio.currentTime + 0.01
        for (let k = 0; k < times; k++) {
          const t = t0 + k * 0.34, end = t + 0.3
          const osc = audio.createOscillator(), roll = audio.createOscillator()
          const depth = audio.createGain(), body = audio.createGain(), env = audio.createGain(), tone = audio.createBiquadFilter()
          osc.type = 'sawtooth'
          osc.frequency.setValueAtTime(118 * pitch, t)
          osc.frequency.exponentialRampToValueAtTime(82 * pitch, end)
          roll.frequency.value = 26 + k * 4                      // the rolled "rrr"
          depth.gain.value = 0.5; body.gain.value = 0.5          // body swings 0..1 with the roll
          tone.type = 'lowpass'; tone.frequency.value = 950; tone.Q.value = 5
          env.gain.setValueAtTime(0.0001, t)
          env.gain.exponentialRampToValueAtTime(0.16, t + 0.035)
          env.gain.exponentialRampToValueAtTime(0.0001, end)
          roll.connect(depth).connect(body.gain)
          osc.connect(tone).connect(body).connect(env).connect(audio.destination)
          osc.start(t); roll.start(t); osc.stop(end + 0.02); roll.stop(end + 0.02)
        }
      } catch (err) { /* no Web Audio: Kaikai stays quiet */ }
    }
    const voice = { laugh: [1, 1.35], left: [1, 1.15], right: [1, 1.15], wave: [2, 1.05], tail: [2, 0.85], think: [1, 0.9] }
    function react(text, action) {
      const [times, pitch] = voice[action] || [2, 1]
      growl(times, pitch)
      say(text, action)
    }

    // a click leaves a pop where the pointer landed: a ring and six sparks, gone after 700 ms
    function pop(x, y) {
      if (reduced.matches) return
      const box = this.getBoundingClientRect(), el = document.createElement('span')
      el.className = 'kv-pop'
      el.style.left = (x - box.left) + 'px'; el.style.top = (y - box.top) + 'px'
      for (let k = 0; k < 6; k++) { const i = document.createElement('i'); i.style.setProperty('--a', (k * 60 + 15) + 'deg'); el.append(i) }
      this.append(el)
      setTimeout(() => el.remove(), 700)
    }
    const popAt = pop.bind(this)

    button.disabled = false
    button.addEventListener('click', event => {
      if (event.detail) {
        popAt(event.clientX, event.clientY)
        const part = event.target.closest('[data-touch]')?.dataset.touch ?? event.target.closest('[data-part]')?.dataset.part
        const face = parts.face.getBoundingClientRect()
        if (part === 'glasses' || part?.includes('left') || part?.includes('right')) {
          const left = event.clientX < face.left + face.width / 2
          return react(left ? kvT('Kedip kiri!') : kvT('Kedip kanan!'), left ? 'left' : 'right')
        }
        if (part === 'mouth') return react(kvT('Hap! Dapat satu!'), 'catch')
        if (part === 'wave') return react(full && !flying ? kvT('Ini cara kami beradaptasi!') : kvT('Tos dulu!'), full && !flying ? 'present' : 'wave')
        if (part === 'feet' && climbing) return react(kvT('Aku lagi manjat!'), 'glide')
        if (part === 'feet') return react(flying ? kvT('Aku terbang!') : kvT('Yuk, melangkah bareng!'), flying ? 'glide' : 'hop')
        if (part === 'tail') return react(kvT('Ekorku bisa menggulung!'), 'tail')
        if (part === 'torso') return react(kvT('Hahaha, geli!'), 'laugh')
        if (part === 'head') return react(kvT('Hmm… lagi cari ide?'), 'think')
      }
      const message = lines[line++ % lines.length]
      react(message, idle[idleIndex++ % idle.length])
    }, { signal })

    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return
      hovered = true
      if (!preview && climbing && gesture !== 'wave') play('wave')
      else if (!gesture && !preview) play(flying ? 'glide' : 'wave')
    }, { signal })
    button.addEventListener('pointerleave', () => { hovered = false }, { signal })
    function follow(event) {
      if (event.pointerType === 'touch') return
      pointerX = event.clientX
      pointerY = event.clientY
      trackUntil = time + 4
      dirty = true
    }
    function release() { trackUntil = 0 }
    window.addEventListener('blur', release, { signal })
    document.documentElement.addEventListener('pointerleave', release, { signal })
    window.addEventListener('scroll', () => { dirty = true }, { signal, passive: true })
    window.addEventListener('resize', () => { dirty = true }, { signal })

    const clamp = n => Math.max(-1, Math.min(1, n))
    const move = (name, value) => {
      if (parts[name].getAttribute('transform') !== value) parts[name].setAttribute('transform', value)
    }
    // Both feet and the lower hand stay anchored. Rotate the free arm
    // at the shoulder and compensate for its reach at the wrist.
    function climb(reach, arm) {
      const open = smoothStep(reach * 4)
      const length = 1 + .53 * reach
      const size = .7 + .3 * open
      move('reach', `translate(361 470) rotate(${reach * (-30 + arm * .48)}) scale(${length} 1) translate(-361 -470)`)
      move('palm', `rotate(${reach * (48 + arm * 2.2)}) scale(${size / length} ${size})`)
      if (parts.palm.getAttribute('opacity') !== String(open)) {
        parts.palm.setAttribute('opacity', open)
        parts.fist.setAttribute('opacity', 1 - open)
      }
    }
    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt
      if (!greeted && time > 0.8) { greeted = true; say(hello, 'wave') }
      else if (!peekSide && !held && !preview && time > idleAt && !hovered && !(flying && compact.matches) && !bubble.classList.contains('is-on')) {
        if (growlOnly || idleN++ % 2 === 0) say(growls[growlN++ % growls.length], 'tail')
        else say(lines[line++ % lines.length], 'wave')
      }
      if (!preview && !held && !peekSide && time >= nextMove) {
        play(idle[idleIndex++ % idle.length])
      }
      const t = time - began
      // Read the stable button bounds once per input frame, before any SVG writes.
      if (time > trackUntil) {
        targetX = 0.13 * Math.sin(time * 1.5)
        targetY = 0.09 * Math.cos(time * 1.2)
      } else if (dirty) {
        const rect = button.getBoundingClientRect()
        targetX = clamp((pointerX - rect.left - rect.width * 0.46) / (innerWidth * 0.26))
        targetY = clamp((pointerY - rect.top - rect.height * (full ? 0.32 : 0.43)) / (innerHeight * 0.28))
        dirty = false
      }
      // Exponential damping keeps the eyes slightly ahead of the head at any refresh rate.
      const headEase = 1 - Math.exp(-dt / 0.145)
      const eyeEase = 1 - Math.exp(-dt / 0.065)
      x += (targetX - x) * headEase
      y += (targetY - y) * headEase
      lookX += (targetX - lookX) * eyeEase
      lookY += (targetY - lookY) * eyeEase
      joy += (Number(hovered || t < 1.2) - joy) * headEase

      animatePose(dt)
      const breath = .006 * (1 - Math.cos(time * 1.65))
      const floor = full ? 752 : 640
      const lift = (flying ? 9 * Math.sin(time * 2.5) * (1 - pose.hang) : 0) - 39 * pose.lift
      const height = 1 + breath - pose.squash
      const width = 1 + .42 * pose.squash - .03 * pose.lift
      const lean = pose.sway * (flying ? 4 : full ? 2 : 1)
      if (climbing) {
        if (held) search(time - started)
        else if (gesture === 'land' && time - started < .4) search(time - started, true)
        else climb(pose.reach, pose.arm)
      } else move('body', `translate(275 ${floor + lift}) rotate(${lean}) scale(${width} ${height}) translate(-275 ${-floor})`)
      if (full && !climbing) {
        const gestureAngle = flying ? 4 * Math.sin(time * 2.5) : -3 - 2 * Math.sin(time * 1.65)
        move('wave', `rotate(${gestureAngle + pose.arm} 377 486)`)
        if (flying && freeArm) {
          if (pose.hang) freeArm.setAttribute('transform', `rotate(${pose.hang * (-17 + 5 * Math.sin(time * 7))} 180 480)`)
          else freeArm.removeAttribute('transform')
        }
        if (shadow && pose.lift) {
          const radius = 1 - .36 * pose.lift
          shadow.setAttribute('transform', `translate(273 753) scale(${radius}) translate(-273 -753)`)
        } else if (shadow?.hasAttribute('transform')) {
          shadow.removeAttribute('transform')
        }
        for (let i = 0; i < legs.length; i++) {
          const leg = legs[i]
          if (!leg) continue
          const side = i ? -1 : 1
          const step = Math.max(0, side * pose.step)
          const a = side * (step * 17 + 16 * pose.kick)
          if (flying) {
            const paddle = Math.sin(time * 3.6 + i * 1.7) * 8
            const restAngle = side * 22 + paddle + a
            const dangling = -side * 6 + pose.kick * (i ? 14 : 18) + i * 5 * Math.sin(time * 9)
            leg.style.transform = `rotate(${restAngle + (dangling - restAngle) * pose.hang}deg)`
          } else {
            leg.setAttribute('transform', `translate(0 ${-step * 39}) rotate(${a} ${i ? 360 : 205} 630)`)
          }
        }
      } else if (!full) {
        move('wave', `rotate(${pose.arm} 394 523)`)
      }
      const curl = 1 - .15 * pose.curl
      move('tail', `translate(170 614) rotate(${3 + 3 * Math.sin(time * 1.4) + pose.curl * 23}) scale(${curl}) translate(-170 -614)`)
      const tilt = pose.tilt + (full && !flying ? 4 : 0)
      const headY = y * 8 - joy * 6 + pose.nod + 8 * pose.lift - 16 * pose.hang
      move('head', `translate(${x * 9 + pose.turn} ${headY}) rotate(${x * 3 + tilt} 272 415)`)
      move('face', `translate(${x * 9 + (full && !flying ? 6 : 0)} ${y * 6})`)
      move('glasses', `translate(0 ${pose.glasses}) rotate(${.22 * pose.glasses} 272 237)`)
      const talk = t < 1 && gesture !== 'catch' ? Math.sin(t * Math.PI * 5) ** 2 : 0
      const mouthWidth = 1 + joy * .08 + pose.smile * .1 - pose.surprise * .54 - .22 * pose.hang
      const mouthHeight = .86 + joy * .1 + pose.smile * .16 - talk * .38
      move('mouth', `translate(272 340) scale(${mouthWidth} ${mouthHeight}) translate(-272 -340)`)

      if (time > blinkAt + .2) blinkAt = time + 3 + Math.random() * 2
      const blink = Math.max(0, 1 - Math.abs(time - blinkAt - .1) / .1)
      for (const side of sides) {
        const closed = Math.max(blink, side === 'left' ? pose.winkL : pose.winkR)
        const lid = Math.min(1, closed * 1.45)
        move(side, `translate(0 ${237 * lid}) scale(1 ${1 - lid})`)
        const gaze = pose.gaze + (side === 'left' ? pose.split : -pose.split)
        const px = lookX * 16 * (1 - pose.focus) + gaze * pose.focus
        const py = lookY * 13 * (1 - pose.focus) + pose.gazeY * pose.focus
        move('pupil-' + side, `translate(${px} ${py})`)
        const arc = parts['wink-' + side]
        const opacity = String(Math.max(0, (closed - .68) / .32))
        if (arc.getAttribute('opacity') !== opacity) arc.setAttribute('opacity', opacity)
      }
      frame = requestAnimationFrame(tick)
    }

    function sync() {
      if (visible && !document.hidden && !reduced.matches) {
        if (frame) return
        window.addEventListener('pointermove', follow, { signal, passive: true })
        last = performance.now()
        frame = requestAnimationFrame(tick)
      } else {
        window.removeEventListener('pointermove', follow)
        cancelAnimationFrame(frame)
        frame = 0
        hovered = false
        release()
        if (reduced.matches) {
          gesture = ''
          Object.assign(pose, rest)
          snack?.scene.remove()
          snack = null
          if (climbing) {
            climb(0, 0)
            search(.24)
          }
          shadow?.removeAttribute('transform')
          freeArm?.removeAttribute('transform')
          for (const leg of legs) {
            leg?.removeAttribute('transform')
            leg?.style.removeProperty('transform')
          }
          for (const node of Object.values(parts)) node.removeAttribute('transform')
          for (const side of sides) parts['wink-' + side].setAttribute('opacity', '0')
        }
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(button)
    document.addEventListener('visibilitychange', sync, { signal })
    reduced.addEventListener('change', sync, { signal })
    // the page can make Kaikai say something (silent: sound only follows a click)
    this.speak = (text, pose = 'wave') => say(text, pose)
    this.dispose = () => {
      observer.disconnect()
      controller.abort()
      cancelAnimationFrame(frame)
      clearTimeout(reset)
      snack?.scene.remove()
      this.playGesture = undefined
      this.setHeld = undefined
      this.setPeeking = undefined
      this.classList.remove('is-held')
      this.speak = undefined
      audio?.close()
      bubble.classList.remove('is-on')
      bubble.textContent = fallback
      button.disabled = true
    }
  }

  disconnectedCallback() { this.dispose?.() }
}

customElements.define('kv-mascot', KairavMascot)
