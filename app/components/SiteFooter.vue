<script setup lang="ts">
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale, locales } = useI18n()
const other = computed(() => locales.value.find(l => l.code !== locale.value)!)
const year = useState('footer-year', () => new Date().getFullYear())
</script>

<template>
<footer class="footer closing kv-close" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="kv-cta">
      <div class="kv-hub" aria-hidden="true">
        <svg viewBox="0 0 320 150" preserveAspectRatio="none" class="kv-hub__lines">
          <path d="M160 0V54"/><path d="M160 54H64V96"/><path d="M160 54H256V96"/><path d="M160 54V80"/>
          <path class="kv-flow" pathLength="100" d="M160 0V54H64V96" style="--i:0"/><path class="kv-flow" pathLength="100" d="M160 0V54H256V96" style="--i:1"/>
        </svg>
        <span class="kv-hub__side kv-hub__side--l"><svg class="ic ic-svg ic-20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></g></svg></span>
        <span class="kv-hub__core"><img src="/logo.png" alt="" width="56" height="56"></span>
        <span class="kv-hub__side kv-hub__side--r"><svg class="ic ic-svg ic-20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></g></svg></span>
      </div>
      <h2 id="close-h">{{ $t('Start a project with Kairav Studio') }}</h2>
      <p>{{ $t('Tell us by email what you want to build. We reply with follow-up questions and the first steps.') }}</p>
      <div class="btn-row">
        <a class="btn btn--primary" :href="`mailto:${site.email}`">{{ $t('Send an email') }}</a>
        <a class="btn btn--secondary" :href="`${localePath('/')}#layanan`">{{ $t('See services') }}</a>
      </div>
    </div>
  </div>
  <div class="kv-band">
    <div class="wrap kv-band__grid">
      <div class="kv-band__lead">
        <p class="kv-band__title">{{ $t('From an idea') }} <img class="kv-band__logo" src="/logo.png" alt="Kairav Studio" width="96" height="96"> {{ $t('to a system that runs.') }}</p>
        <!-- Instagram, Threads: add here once the accounts exist (kairavstudio.md K22, K30) -->
        <ul class="kv-social" role="list">
          <li><a :href="`mailto:${site.email}`" :aria-label="site.email" :title="site.email"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></a></li>
          <li><a :href="site.whatsappUrl" rel="noopener" target="_blank" aria-label="WhatsApp Kairav Studio" title="WhatsApp"><svg viewBox="0 0 256 258" width="22" height="22" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"/><path d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"/></svg></a></li>
          <li><a :href="site.github" rel="noopener" target="_blank" aria-label="GitHub Kairav Studio" title="GitHub"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-8-2"/></svg></a></li>
        </ul>
      </div>
      <div class="kv-band__info">
        <dl class="kv-band__fact"><dt>{{ $t('Services') }}</dt><dd>{{ $t('Websites, system integration, AI, IoT') }}</dd></dl>
        <ul class="kv-band__links">
          <li><a :href="`${localePath('/')}#layanan`">{{ $t('Services') }}</a></li>
          <li><a :href="localePath('/works')">{{ $t('Projects') }}</a></li>
          <li><a :href="localePath('/teams')">{{ $t('Members') }}</a></li>
          <li><a :href="localePath('/about')">{{ $t('About') }}</a></li>
          <li><a :href="localePath('/contact')">{{ $t('Contact') }}</a></li>
        </ul>
      </div>
      <kv-mascot>
        <p class="kv-bubble" role="status">{{ $t("Hi! I'm Kaikai. Got a project you want to build?") }}</p>
        <button type="button" disabled :aria-label="$t('Chat with Kaikai, the Kairav chameleon')">
          <KaikaiArt />
        </button>
      </kv-mascot>
    </div>
  </div>
  <div class="wrap kv-foot">
    <p>&copy; {{ year }} Kairav Studio <a class="kv-lang" :href="switchLocalePath(other.code) || localePath('/', other.code)" :hreflang="other.code" :lang="other.code">{{ other.name }}</a></p>
    <a href="#top" class="kv-foot__top">{{ $t('Back to top') }} <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></a>
  </div>
</footer>
</template>

<style>
.kv-lang { margin-left: 1em; color: inherit; }
</style>
