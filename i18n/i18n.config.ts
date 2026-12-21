// Keys are English sentences, so a key missing from a locale is already its English text.
// fallbackFormat compiles that key as the message, so {placeholders} and <i18n-t> slots work in English too.
export default defineI18nConfig(() => ({
  fallbackLocale: false,
  fallbackFormat: true,
  missingWarn: false,
  fallbackWarn: false,
  warnHtmlMessage: false
}))
