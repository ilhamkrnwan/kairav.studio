<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const description = () => `${t('Tell Kairav Studio about your project by email at')} ${site.email}. ${t('We are based in Sleman, Daerah Istimewa Yogyakarta.')}`
useHead({ title: () => t('Contact') })
useSeoMeta({ description, ogTitle: () => t('Contact Kairav Studio'), ogDescription: description })

// The form builds a mailto (nothing is sent to a server); the copy button copies the address.
const showError = ref(false)
const story = ref<HTMLTextAreaElement>()
function send(e: Event) {
  const d = new FormData(e.target as HTMLFormElement)
  const cerita = String(d.get('cerita') || '').trim()
  showError.value = !cerita
  if (!cerita) { story.value?.focus(); return }
  const nama = String(d.get('nama') || '').trim(), jenis = d.getAll('jenis') as string[], kapan = String(d.get('kapan') || '').trim()
  const subject = t('New project') + (jenis.length ? ': ' + jenis.join(', ') : '') + (nama ? ` ${t('from')} ${nama}` : '')
  const meta = [nama && `${t('Name')}: ${nama}`, jenis.length && `${t('Project type')}: ${jenis.join(', ')}`, kapan && `${t('Needed by')}: ${kapan}`].filter(Boolean)
  const body = (meta.length ? meta.join('\n') + '\n\n' : '') + cerita
  location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const copied = ref<'' | 'done' | 'fail'>('')
async function copy() {
  try { await navigator.clipboard.writeText(site.email); copied.value = 'done' }
  catch { copied.value = 'fail' }
  setTimeout(() => { copied.value = '' }, 2000)
}
</script>

<template>
<!-- kontak.html: one studio email (F1) and the domicile (Sleman, DIY). WhatsApp and GitHub per K30; no street address (K21). The form only composes a mailto. -->
<main id="top">
  <section class="section ab-hero" aria-labelledby="kt-h">
    <div class="wrap">
      <span class="pill"><span class="dot" aria-hidden="true"></span>{{ $t('Contact') }}</span>
      <h1 id="kt-h">{{ $t('Tell us about your project') }}</h1>
      <p class="ab-lead">{{ $t('By email or WhatsApp, whichever suits you best. Write what you want to build, and we reply with follow-up questions and the first steps.') }}</p>
    </div>
  </section>

  <section class="section kt-ch-sec" :aria-label="$t('How to reach us')">
    <div class="wrap">
      <ul class="kt-ch" role="list">
        <li class="kt-ch__item">
          <span class="kt-ch__ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
          <span class="kt-ch__label">{{ $t('Email') }}</span>
          <a class="kt-ch__value" :href="`mailto:${site.email}`">{{ site.email }}</a>
          <button class="kt-copy" type="button" :data-copy="site.email" @click="copy"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span data-copy-label>{{ copied === 'done' ? $t('Copied') : copied === 'fail' ? `${$t('Copy it manually:')} ${site.email}` : $t('Copy address') }}</span></button>
        </li>
        <li class="kt-ch__item">
          <span class="kt-ch__ic"><svg viewBox="0 0 256 258" width="20" height="20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"/><path d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"/></svg></span>
          <span class="kt-ch__label">WhatsApp</span>
          <a class="kt-ch__value" :href="site.whatsappUrl" rel="noopener" target="_blank">{{ site.whatsapp }}</a>
          <a class="kt-copy" :href="site.whatsappUrl" rel="noopener" target="_blank">{{ $t('Chat now') }}</a>
        </li>
        <li class="kt-ch__item">
          <span class="kt-ch__ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg></span>
          <span class="kt-ch__label">{{ $t('Based in') }}</span>
          <span class="kt-ch__value">Sleman, Daerah Istimewa Yogyakarta</span>
          <span class="kt-ch__note">{{ $t('We talk over chat or online meetings.') }}</span>
        </li>
      </ul>
    </div>
  </section>

  <section class="section" id="tulis" :aria-label="$t('Write a message')">
    <div class="wrap kt">
      <form class="kt-form" data-mailto novalidate @submit.prevent="send">
        <h2>{{ $t('Put your message together') }}</h2>
        <p class="kt-form__hint">{{ $t('This form sends nothing to a server. The button below opens your email app with the message already written.') }}</p>
        <label class="kt-field"><span>{{ $t('Your name') }}</span><input name="nama" autocomplete="name" :placeholder="$t('Name or organization')"></label>
        <fieldset class="kt-field">
          <legend>{{ $t('Project type') }}</legend>
          <div class="kt-types"><label class="kt-type"><input type="checkbox" name="jenis" :value="$t('Website or landing page')"><span>{{ $t('Website or landing page') }}</span></label><label class="kt-type"><input type="checkbox" name="jenis" :value="$t('System integration')"><span>{{ $t('System integration') }}</span></label><label class="kt-type"><input type="checkbox" name="jenis" :value="$t('AI adoption')"><span>{{ $t('AI adoption') }}</span></label><label class="kt-type"><input type="checkbox" name="jenis" value="IoT"><span>IoT</span></label><label class="kt-type"><input type="checkbox" name="jenis" :value="$t('Continue an existing system')"><span>{{ $t('Continue an existing system') }}</span></label><label class="kt-type"><input type="checkbox" name="jenis" :value="$t('Not sure yet')"><span>{{ $t('Not sure yet') }}</span></label></div>
        </fieldset>
        <label class="kt-field"><span>{{ $t('Tell us briefly') }}</span><textarea ref="story" name="cerita" rows="5" required :placeholder="$t('What you want to build, who it is for, and what systems you use now.')"></textarea></label>
        <label class="kt-field"><span>{{ $t('When do you need it') }} <small>{{ $t('(optional)') }}</small></span><input name="kapan" :placeholder="$t('For example: before March 2027')"></label>
        <p class="kt-error" data-error :hidden="!showError">{{ $t('Tell us about the project first in the "Tell us briefly" field.') }}</p>
        <button class="btn btn--primary" type="submit">{{ $t('Open in your email app') }}</button>
      </form>

      <aside class="kt-info" :aria-label="$t('Writing guide')">
        <div class="kt-block">
          <h2>{{ $t('What helps us answer') }}</h2>
          <ul class="kt-list" role="list">
            <li>{{ $t('What you want to build, and what problem it should solve') }}</li>
            <li>{{ $t('Who will use it') }}</li>
            <li>{{ $t('The systems or apps you use now') }}</li>
            <li>{{ $t('Roughly when you need it') }}</li>
          </ul>
        </div>
        <p class="kt-next">{{ $t('After that, the steps are the same as on the') }} <a :href="`${localePath('/about')}#alur`">{{ $t('About page') }}</a>: {{ $t('we talk, then the scope and cost are sent in writing before work starts.') }}</p>
      </aside>
    </div>
  </section>
</main>
</template>
