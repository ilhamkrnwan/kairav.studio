<script setup lang="ts">
definePageMeta({ kit: ['mascot/float.js', 'tentang.js'] })

const { t } = useI18n()
const localePath = useLocalePath()

useHead({ title: () => t('About') })
useSeoMeta({
  description: () => t('Kairav Studio is a small team of developers that adapts to your project: how we work from your story to launch, and why our mascot is a chameleon.'),
  ogTitle: () => t('About Kairav Studio'),
  ogDescription: () => t('How Kairav Studio works, and why our mascot is a chameleon.')
})
</script>

<template>
<!-- About page: the studio voice opens, Kaikai lives in the middle section (colour changes per service) and a floating
     Kaikai (kit mascot/float.js) follows from there; no studio history (F7) and no member list here. -->
<main id="top">
  <section class="section ab-hero" aria-labelledby="ab-h">
    <div class="wrap ab-hero__c">
      <span class="pill"><span class="dot" aria-hidden="true"></span>{{ $t('About Kairav Studio') }}</span>
      <h1 id="ab-h">{{ $t('A team that adapts to your project') }}</h1>
      <p class="ab-lead">{{ $t('How we work, who gets involved, and why our mascot is a chameleon.') }}</p>
      <div class="ab-hub" aria-hidden="true">
        <svg class="kv-hub__lines" viewBox="0 0 760 180">
          <path d="M380 0V88"/><path d="M380 0V60H70V112"/><path d="M380 0V60H230V112"/><path d="M380 0V60H530V112"/><path d="M380 0V60H690V112"/>
          <path class="kv-flow" pathLength="100" d="M380 0V88" style="--i:4"/><path class="kv-flow" pathLength="100" d="M380 0V60H70V112" style="--i:0"/><path class="kv-flow" pathLength="100" d="M380 0V60H230V112" style="--i:1"/><path class="kv-flow" pathLength="100" d="M380 0V60H530V112" style="--i:2"/><path class="kv-flow" pathLength="100" d="M380 0V60H690V112" style="--i:3"/>
        </svg>
        <!-- phones: the core sits above the four services, so the lines branch down from it -->
        <svg class="kv-hub__lines ab-hub__m" viewBox="0 0 100 60" preserveAspectRatio="none">
          <path d="M50 0V30H12.5V60"/><path d="M50 0V30H37.5V60"/><path d="M50 0V30H62.5V60"/><path d="M50 0V30H87.5V60"/>
          <path class="kv-flow" pathLength="100" d="M50 0V30H12.5V60" style="--i:0"/><path class="kv-flow" pathLength="100" d="M50 0V30H37.5V60" style="--i:1"/><path class="kv-flow" pathLength="100" d="M50 0V30H62.5V60" style="--i:2"/><path class="kv-flow" pathLength="100" d="M50 0V30H87.5V60" style="--i:3"/>
        </svg>
        <span class="ab-hub__core"><img src="/logo.png" alt="" width="64" height="64"></span>
        <span class="ab-hub__side" style="--x:9.211%"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/></svg><b>{{ $t('Websites') }}</b></span><span class="ab-hub__side" style="--x:30.263%"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg><b>{{ $t('Integration') }}</b></span><span class="ab-hub__side" style="--x:69.737%"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/></svg><b>AI</b></span><span class="ab-hub__side" style="--x:90.789%"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg><b>IoT</b></span>
      </div>
    </div>
  </section>

  <section class="section statement" id="kenali" data-moment="word-highlight" :aria-label="$t('Get to know Kairav Studio')">
    <div class="wrap">
      <p class="t-label">{{ $t('Get to know Kairav Studio') }}</p>
      <p class="mo-wh__text">{{ $t('Kairav Studio is a team of developers from Sleman, Yogyakarta. We build websites, system integration, AI adoption, and IoT') }} <strong>{{ $t('from the first chat to after launch') }}</strong>. {{ $t('Each project is handled by the members whose skills fit it best. The details and cost are sent in writing before we start, you can see the progress through regular demos, and after launch you choose who looks after it.') }}</p>
    </div>
  </section>

  <section class="section" id="alur" aria-labelledby="alur-h">
    <div class="wrap ab-flow">
      <div class="ab-flow__head">
        <span class="pill">{{ $t('Project flow') }}</span>
        <h2 id="alur-h">{{ $t('From your story to a system that runs') }}</h2>
        <p>{{ $t('The same seven steps for every project. Open each step to see what happens; the label shows who moves.') }}</p>
      </div>
      <div class="ab-steps">
        <details class="ab-step" name="alur" data-step="1" open>
          <summary><span class="ab-step__n" aria-hidden="true">01</span><span class="ab-step__t">{{ $t('Story') }} <span class="ab-step__who">{{ $t('You') }}</span></span><span class="ab-step__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary>
          <div class="ab-step__body">
            <p>{{ $t('Send an email to') }} <a :href="`mailto:${site.email}`">{{ site.email }}</a>: {{ $t('what you want to build, who it is for, and when you need it.') }}</p>
            <div class="ab-scene b-art ab-sc-mail" aria-hidden="true">
              <div class="ab-mail">
                <p class="ab-mail__to">{{ $t('To') }} <b>{{ site.email }}</b></p>
                <p class="ab-mail__sub">{{ $t('I want a website for my shop') }}</p>
                <span class="ab-ln" style="--w:92%;--d:.25s"></span><span class="ab-ln" style="--w:74%;--d:.5s"></span><span class="ab-ln" style="--w:84%;--d:.75s"></span>
                <span class="ab-mail__send"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>{{ $t('Send') }}</span>
              </div>
            </div>
          </div>
        </details>
        <details class="ab-step" name="alur" data-step="2">
          <summary><span class="ab-step__n" aria-hidden="true">02</span><span class="ab-step__t">{{ $t('Talk') }} <span class="ab-step__who">{{ $t('Together') }}</span></span><span class="ab-step__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary>
          <div class="ab-step__body">
            <p>{{ $t('We map out what you need, who will use it, and any limits, over chat or an online meeting.') }}</p>
            <div class="ab-scene b-art ab-sc-chat" aria-hidden="true">
              <p class="ab-bub" style="--d:.1s">{{ $t('Who will use it?') }}</p>
              <p class="ab-bub ab-bub--you" style="--d:.9s">{{ $t('Customers and the shop admin') }}</p>
              <p class="ab-bub" style="--d:1.7s">{{ $t('Does it need to connect to WhatsApp?') }}</p>
              <p class="ab-bub ab-bub--you" style="--d:2.5s">{{ $t('Yes, for order updates') }}</p>
            </div>
          </div>
        </details>
        <details class="ab-step" name="alur" data-step="3">
          <summary><span class="ab-step__n" aria-hidden="true">03</span><span class="ab-step__t">{{ $t('Details') }} <span class="ab-step__who">{{ $t('Us') }}</span></span><span class="ab-step__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary>
          <div class="ab-step__body">
            <p>{{ $t('We send the scope, time estimate, and cost in writing before any work starts.') }}</p>
            <div class="ab-scene b-art ab-sc-doc" aria-hidden="true">
              <div class="ab-doc">
                <p class="ab-doc__title">{{ $t('Project details') }}</p>
                <p class="ab-doc__row" style="--d:.3s"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Scope') }}</p>
                <p class="ab-doc__row" style="--d:.8s"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Time estimate') }}</p>
                <p class="ab-doc__row" style="--d:1.3s"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Cost') }}</p>
                <span class="ab-doc__tag" style="--d:1.9s">{{ $t('Sent in writing') }}</span>
              </div>
            </div>
          </div>
        </details>
        <details class="ab-step" name="alur" data-step="4">
          <summary><span class="ab-step__n" aria-hidden="true">04</span><span class="ab-step__t">{{ $t('Build the team') }} <span class="ab-step__who">{{ $t('Us') }}</span></span><span class="ab-step__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary>
          <div class="ab-step__body">
            <p>{{ $t('Only the members whose skills are needed take part. You know exactly who is working on it.') }}</p>
            <div class="ab-scene b-art ab-sc-team" aria-hidden="true">
              <span class="ab-pick" style="--d:.2s"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>{{ $t('UI designer') }}</span>
              <span class="ab-pick ab-pick--off"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>Backend</span>
              <span class="ab-pick" style="--d:.7s"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>Frontend</span>
              <span class="ab-pick ab-pick--off"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/></svg>AI</span>
              <span class="ab-pick ab-pick--off"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>IoT</span>
              <span class="ab-pick ab-pick--off"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/></svg>{{ $t('Integration') }}</span>
              <p class="ab-sc-team__note" style="--d:1.2s">{{ $t('Only the roles that are needed take part') }}</p>
            </div>
          </div>
        </details>
        <details class="ab-step" name="alur" data-step="5">
          <summary><span class="ab-step__n" aria-hidden="true">05</span><span class="ab-step__t">{{ $t('Build') }} <span class="ab-step__who">{{ $t('Together') }}</span></span><span class="ab-step__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary>
          <div class="ab-step__body">
            <p>{{ $t('Regular demos let you see the results and correct the direction early.') }}</p>
            <div class="ab-scene b-art ab-sc-build" aria-hidden="true">
              <div class="sv-web">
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
              <span class="ab-demo" style="--d:1s">{{ $t("This week's demo") }}</span>
            </div>
          </div>
        </details>
        <details class="ab-step" name="alur" data-step="6">
          <summary><span class="ab-step__n" aria-hidden="true">06</span><span class="ab-step__t">{{ $t('Launch') }} <span class="ab-step__who">{{ $t('Us') }}</span></span><span class="ab-step__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary>
          <div class="ab-step__body">
            <p>{{ $t('The system is set up on your server or one you choose, then we check it together before it goes into use.') }}</p>
            <div class="ab-scene b-art ab-sc-live" aria-hidden="true">
              <div class="ab-live">
                <p class="ab-live__url">{{ $t('yourname.com') }}</p>
                <span class="ab-live__bar"><i></i></span>
                <p class="ab-live__ok"><i></i>{{ $t('Online, ready to use') }}</p>
              </div>
            </div>
          </div>
        </details>
        <details class="ab-step" name="alur" data-step="7">
          <summary><span class="ab-step__n" aria-hidden="true">07</span><span class="ab-step__t">{{ $t('After launch') }} <span class="ab-step__who">{{ $t('You') }}</span></span><span class="ab-step__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary>
          <div class="ab-step__body">
            <p>{{ $t('Choose: we look after it, hands off, or call us when needed.') }} <a :href="`${localePath('/')}#setelah-rilis`">{{ $t('See all three options') }}</a>.</p>
            <div class="ab-scene b-art ab-sc-after" aria-hidden="true">
              <span class="ab-opt" style="--d:.2s"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></svg>{{ $t('We look after it') }}</span>
              <span class="ab-opt" style="--d:.6s"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/></svg>{{ $t('Hands off') }}</span>
              <span class="ab-opt" style="--d:1s"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>{{ $t('Call us when needed') }}</span>
            </div>
          </div>
        </details>
      </div>
    </div>
  </section>

  <section class="section" id="bunglon" aria-labelledby="bunglon-h">
    <div class="wrap">
      <div class="ab-chameleon">
        <div class="ab-chameleon__stage">
          <div class="ab-chips" role="group" :aria-label="$t('Change Kaikai\'s color')">
            <span>{{ $t('Try changing my color') }}</span>
            <button type="button" class="ab-chip" data-hue="0deg" data-glow="#55cf62" aria-pressed="true">{{ $t('Websites') }}</button><button type="button" class="ab-chip" data-hue="95deg" data-glow="#3fa7e8" aria-pressed="false">{{ $t('Integration') }}</button><button type="button" class="ab-chip" data-hue="160deg" data-glow="#9a7bf0" aria-pressed="false">AI</button><button type="button" class="ab-chip" data-hue="-75deg" data-glow="#f0b43c" aria-pressed="false">IoT</button>
          </div>
          <kv-mascot>
            <p class="kv-bubble" role="status">{{ $t("Hi! I'm Kaikai.") }}</p>
            <button type="button" disabled :aria-label="$t('Chat with Kaikai, the Kairav chameleon')">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-75 -34 745 835" role="img" :aria-label="$t('Kaikai standing with open arms, introducing Kairav')" stroke-linejoin="round" stroke-linecap="round">
  <ellipse data-stance="stand" cx="273" cy="753" rx="218" ry="21" fill="#102328" opacity=".15"/>
  <g data-part="body">
    <g data-part="tail">
      <path d="M237 617 C139 702 -57 656 -37 510 C-25 414 115 419 117 516 C119 598 20 590 17 528 C16 503 42 489 60 511" fill="none" stroke="#102328" stroke-width="52"/>
      <path d="M237 617 C139 702 -57 656 -37 510 C-25 414 115 419 117 516 C119 598 20 590 17 528 C16 503 42 489 60 511" fill="none" stroke="#39bf69" stroke-width="31"/>
      <path d="M175 655 C62 679 -36 622 -44 540" fill="none" stroke="#209960" stroke-width="12"/>
      <path d="M-35 482 C-16 441 39 425 77 449" fill="none" stroke="#bdf680" stroke-width="9"/>
    </g>
    <g data-part="feet" fill="#55cf62" stroke="#102328" stroke-width="10">
      <g class="kk-leg kk-leg-l">
        <path d="M197 603 C162 619 156 674 151 702 C109 700 84 717 87 735 C88 744 98 750 109 749 C116 764 151 761 167 755 C201 757 219 749 218 725 L249 642 Z"/>
        <path d="M157 698 C162 663 177 627 201 614 L233 643 L215 704 C202 679 182 679 157 698 Z" fill="#20995e" stroke="none"/>
        <path d="M109 749 C107 737 116 726 134 724 M164 755 C158 744 163 734 175 730" fill="none" stroke-width="7"/>
      </g>
      <g class="kk-leg kk-leg-r">
        <path d="M312 639 L338 713 C337 745 362 753 393 750 C420 757 440 754 451 742 C481 736 466 700 404 694 C400 655 389 612 361 604 Z"/>
        <path d="M347 709 L326 642 L366 617 C391 649 393 674 398 692 C378 682 354 694 347 709 Z" fill="#20995e" stroke="none"/>
        <path d="M394 749 C398 736 389 726 379 724 M450 743 C455 732 445 720 428 718" fill="none" stroke-width="7"/>
      </g>
    </g>
    <g data-part="torso">
      <path d="M158 550 C166 451 210 401 275 399 C344 391 382 455 406 534 C438 632 369 675 286 677 C197 680 141 643 158 550 Z" fill="#55cf62" stroke="#102328" stroke-width="11"/>
      <path d="M174 511 C203 411 252 398 298 403 C339 408 367 452 381 486 C316 465 245 502 208 545 C185 568 179 613 206 649 C155 624 153 589 174 511 Z" fill="#20995e"/>
      <path d="M228 599 C227 530 262 473 307 473 C353 473 394 544 395 592 C396 639 352 655 308 655 C259 655 229 639 228 599 Z" fill="#ffe483" stroke="#102328" stroke-width="8"/>
      <path d="M269 514 C289 508 329 508 346 514 M244 559 C275 548 344 548 378 559 M241 606 C282 593 343 595 382 606" stroke="#efb949" stroke-width="7" fill="none"/>
      <ellipse cx="193" cy="603" rx="10" ry="9" fill="#259c60"/>
      <ellipse cx="207" cy="627" rx="7" ry="7" fill="#259c60"/>
      <g data-stance="stand">
        <path d="M199 448 C154 449 100 487 111 533 C116 555 149 584 178 588 C197 593 217 595 220 581 C239 578 237 560 225 554 C233 537 216 530 203 534 L182 536 C165 522 169 516 197 501" fill="#62db63" stroke="#102328" stroke-width="10"/>
        <path d="M115 523 C129 548 154 561 175 563 C174 570 178 580 188 586 C156 579 120 556 115 523 Z" fill="#20995e"/>
        <path d="M197 558 L224 554 M198 575 L218 581 M179 537 C192 544 188 555 178 560" fill="none" stroke="#102328" stroke-width="7"/>
        <path d="M128 512 C133 495 147 480 161 476" fill="none" stroke="#cafa80" stroke-width="9"/>
      </g>
      <g data-stance="fly" display="none">
        <path d="M200 478 C140 478 70 440 34 380" fill="none" stroke="#102328" stroke-width="76" stroke-linecap="round"/>
        <path d="M200 478 C140 478 70 440 34 380" fill="none" stroke="#68de62" stroke-width="56" stroke-linecap="round"/>
        <path d="M170 462 C120 458 82 432 60 402" fill="none" stroke="#c5f77b" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="30" cy="372" rx="42" ry="38" fill="#68de62" stroke="#102328" stroke-width="10"/>
        <path d="M10 342 C6 364 6 384 12 402 M30 338 C26 362 26 386 32 406 M50 342 C46 364 46 384 52 400" fill="none" stroke="#102328" stroke-width="6"/>
      </g>
    </g>
    <g data-part="wave">
      <g data-stance="stand">
        <path d="M370 458 C409 482 435 510 494 480 L508 448 C518 425 543 432 537 456 L533 467 L585 442 C608 431 620 454 602 467 L576 483 L614 474 C636 469 642 494 621 503 L585 519 C557 532 537 542 509 540 C430 593 394 552 380 528" fill="#68de62" stroke="#102328" stroke-width="10"/>
        <path d="M385 528 C422 552 470 542 509 518 C536 530 567 520 599 507 C567 526 537 538 508 534 C452 573 412 566 385 528 Z" fill="#219d61"/>
        <path d="M494 480 C505 478 514 484 519 496 M533 467 L548 462" fill="none" stroke="#102328" stroke-width="7"/>
        <path d="M411 501 C434 514 461 512 479 503" fill="none" stroke="#c5f77b" stroke-width="9"/>
      </g>
      <g data-stance="fly" display="none">
        <path d="M360 478 C420 478 500 440 540 380" fill="none" stroke="#102328" stroke-width="76" stroke-linecap="round"/>
        <path d="M360 478 C420 478 500 440 540 380" fill="none" stroke="#68de62" stroke-width="56" stroke-linecap="round"/>
        <path d="M392 462 C440 458 482 432 506 402" fill="none" stroke="#c5f77b" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="545" cy="372" rx="42" ry="38" fill="#68de62" stroke="#102328" stroke-width="10"/>
        <path d="M525 342 C521 364 521 384 527 402 M545 338 C541 362 541 386 547 406 M565 342 C561 364 561 384 567 400" fill="none" stroke="#102328" stroke-width="6"/>
      </g>
    </g>
    <g data-part="head">
      <path d="M103 209 C80 174 70 130 88 119 C100 111 117 118 144 135 C128 91 136 60 157 61 C174 60 193 73 215 96 C218 39 240 16 265 32 C292 47 309 86 321 129 Z" fill="#22a36b" stroke="#102328" stroke-width="10"/>
      <path d="M114 181 C137 98 214 64 290 75 C373 86 436 136 452 217 C458 253 481 296 470 341 C456 405 376 448 266 444 C147 441 66 400 68 310 C69 259 95 245 114 181 Z" fill="#70e262" stroke="#102328" stroke-width="11"/>
      <path d="M78 298 C96 365 180 403 285 404 C372 405 435 376 466 328 C457 400 369 443 266 438 C147 434 66 390 78 298 Z" fill="#229858"/>
      <path d="M82 319 C86 277 145 270 208 294 C242 307 307 311 353 293 C409 272 462 287 460 327 C458 381 374 422 269 419 C158 416 79 375 82 319 Z" fill="#c6f77d"/>
      <path d="M160 139 C183 109 217 97 245 95" fill="none" stroke="#c3fa87" stroke-width="12"/>
      <ellipse cx="268" cy="94" rx="7" ry="6" fill="#c3fa87"/>
      <path d="M290 81 C309 82 325 88 343 96 C332 114 316 130 308 129 C296 128 303 110 290 81 Z M353 101 C373 111 389 122 401 137 C384 144 359 150 355 141 C352 134 362 124 353 101 Z" fill="#27b563"/>
      <ellipse cx="263" cy="126" rx="10" ry="11" fill="#26b263"/>
      <ellipse cx="240" cy="142" rx="6" ry="6" fill="#26b263"/>
      <g data-part="face">
        <ellipse cx="142" cy="338" rx="28" ry="15" fill="#ff9974"/>
        <ellipse cx="402" cy="338" rx="28" ry="15" fill="#ff9974"/>
        <path d="M132 337 L128 343 M145 337 L141 343 M397 337 L393 343 M410 337 L406 343" stroke="#ed6857" stroke-width="5" fill="none"/>
        <g data-part="mouth">
          <path d="M201 338 C240 350 303 350 343 338 C330 373 301 392 272 392 C240 392 214 372 201 338 Z" fill="#3b202e" stroke="#102328" stroke-width="9"/>
          <path d="M234 373 C252 356 293 354 311 373 C290 391 258 394 234 373 Z" fill="#ff7977"/>
          <path d="M196 344 C196 338 200 334 207 333 M337 333 C345 334 349 338 349 344" fill="none" stroke="#102328" stroke-width="7"/>
        </g>
        <ellipse cx="259" cy="307" rx="4.5" ry="6" fill="#164131"/>
        <ellipse cx="285" cy="307" rx="4.5" ry="6" fill="#164131"/>
        <path d="M149 146 C161 134 183 130 198 135 M345 135 C364 129 382 134 396 146" fill="none" stroke="#102328" stroke-width="10"/>
        <path d="M100 259 L83 226 L81 204 C83 193 101 193 119 192 M444 259 L461 226 L463 204 C461 193 443 193 425 192" fill="#102328" stroke="#102328" stroke-width="10"/>
        <ellipse cx="175" cy="237" rx="80" ry="78" fill="#54c469"/>
        <ellipse cx="369" cy="237" rx="80" ry="78" fill="#54c469"/>
        <g data-part="left">
          <ellipse cx="175" cy="237" rx="72" ry="71" fill="#fffdf1"/>
          <g data-part="pupil-left">
            <ellipse cx="181" cy="241" rx="37" ry="43" fill="#102328"/>
            <path d="M153 253 C167 268 195 268 210 253 C200 286 162 286 153 253 Z" fill="#246660"/>
            <ellipse cx="170" cy="224" rx="12" ry="13" fill="#ffffff"/>
            <ellipse cx="196" cy="248" rx="6" ry="6" fill="#ffffff"/>
          </g>
        </g>
        <g data-part="wink-left" opacity="0">
          <path d="M140 245 C158 216 192 216 210 245" stroke="#102328" stroke-width="13" fill="none"/>
        </g>
        <g data-part="right">
          <ellipse cx="369" cy="237" rx="72" ry="71" fill="#fffdf1"/>
          <g data-part="pupil-right">
            <ellipse cx="363" cy="241" rx="37" ry="43" fill="#102328"/>
            <path d="M335 253 C349 268 377 268 392 253 C382 286 344 286 335 253 Z" fill="#246660"/>
            <ellipse cx="352" cy="224" rx="12" ry="13" fill="#ffffff"/>
            <ellipse cx="378" cy="248" rx="6" ry="6" fill="#ffffff"/>
          </g>
        </g>
        <g data-part="wink-right" opacity="0">
          <path d="M334 245 C352 216 386 216 404 245" stroke="#102328" stroke-width="13" fill="none"/>
        </g>
        <g data-part="glasses">
          <path d="M254 229 C263 216 281 216 290 229" fill="none" stroke="#102328" stroke-width="17"/>
          <ellipse cx="175" cy="237" rx="79" ry="77" fill="none" stroke="#102328" stroke-width="16"/>
          <ellipse cx="369" cy="237" rx="79" ry="77" fill="none" stroke="#102328" stroke-width="16"/>
          <path d="M112 193 C125 175 145 165 166 163 M306 193 C319 175 339 165 360 163" stroke="#476069" stroke-width="5" fill="none"/>
          <path d="M132 174 L142 169 M326 174 L336 169" stroke="#b7dcdc" stroke-width="5" fill="none"/>
        </g>
      </g>
    </g>
  </g>
</svg>
            </button>
          </kv-mascot>
        </div>
        <div class="ab-chameleon__text">
          <span class="pill">{{ $t('Why a chameleon?') }}</span>
          <h2 id="bunglon-h">{{ $t("Hi, I'm Kaikai. Chameleons are great at adapting") }}</h2>
          <p class="ab-why">{{ $t('A chameleon changes its color to match where it is. Kairav works the same way: every project has different users, budgets, and needs, so the team, the way of working, and the technology adapt to you, not the other way round.') }}</p>
          <p class="ab-why">{{ $t('A chameleon can also look two ways at once and hold on tight with its tail. That is what we keep: paying attention to your business needs and the technical side together, then keeping hold of the project after launch.') }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="mulai" aria-labelledby="mulai-h">
    <div class="wrap">
      <div class="feat-head">
        <span class="pill">{{ $t('Starting point') }}</span>
        <h2 id="mulai-h">{{ $t('Start from where you are now') }}</h2>
        <p class="pj-lead">{{ $t("You don't have to start from scratch. Tell us where your project stands, and the flow adapts.") }}</p>
      </div>
      <ul class="ab-starts" role="list">
        <li class="ab-start">
          <div class="b-art ab-art ab-art--idea" aria-hidden="true">
            <span class="ab-idea"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/></svg></span>
            <span class="ab-chipx" style="--d:0s">{{ $t('Who the users are') }}</span><span class="ab-chipx" style="--d:.6s">{{ $t('Main features') }}</span><span class="ab-chipx" style="--d:1.2s">{{ $t('Cost estimate') }}</span>
          </div>
          <h3>{{ $t('Just an idea') }}</h3>
          <p>{{ $t('We help you work out who the users are, the most important features, and the rough cost before anything is built.') }}</p>
        </li>
        <li class="ab-start">
          <div class="b-art ab-art ab-art--sys" aria-hidden="true">
            <div class="ab-app"><span class="ab-app__bar"><i></i><i></i><i></i></span><span class="ab-app__row"></span><span class="ab-app__row" style="--w:70%"></span><span class="ab-app__new">+ {{ $t('New feature') }}</span></div>
          </div>
          <h3>{{ $t('Already have a system') }}</h3>
          <p>{{ $t('We first learn how your current system works, then add features or connect it to other services you use.') }}</p>
        </li>
        <li class="ab-start">
          <div class="b-art sv-hand ab-art" aria-hidden="true">
            <span class="sv-check" style="--d:0s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Fixes') }}</span>
            <span class="sv-check" style="--d:.5s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Updates') }}</span>
            <span class="sv-check" style="--d:1s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>{{ $t('Extra features') }}</span>
          </div>
          <h3>{{ $t('Need fixes or maintenance') }}</h3>
          <p>{{ $t('We can look after a running system on a regular schedule, or you can call us when something needs fixing.') }}</p>
        </li>
      </ul>
    </div>
  </section>
</main>
</template>
