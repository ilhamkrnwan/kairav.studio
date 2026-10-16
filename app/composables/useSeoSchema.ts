interface SeoOptions {
  title: string
  description?: string
  image?: string
  type?: 'website' | 'article'
  canonical?: string
  publishedTime?: string
  author?: string
}

interface FaqItem {
  question: string
  answer: string
}

interface ArticleOptions {
  title: string
  description: string
  slug: string
  date: string
  category?: string
  author?: string
  image?: string
}

export const useSeoSchema = () => {
  const route = useRoute()
  const { locale } = useI18n()
  const localePath = useLocalePath()
  const defaultBaseUrl = 'https://kairavstudio.com'
  const defaultOgImage = `${defaultBaseUrl}/og-image.jpg`

  const setPageSeo = (opts: SeoOptions) => {
    const fullTitle = `${opts.title} — Kairav Studio`
    const desc =
      opts.description ||
      'Kairav Studio builds high-velocity websites, SEO/GEO-ready systems, and scalable digital architectures.'
    const img = opts.image || defaultOgImage
    const pageUrl = `${defaultBaseUrl}${route.path}`

    useSeoMeta({
      title: fullTitle,
      ogTitle: fullTitle,
      twitterTitle: fullTitle,
      description: desc,
      ogDescription: desc,
      twitterDescription: desc,
      ogImage: img,
      twitterImage: img,
      twitterCard: 'summary_large_image',
      ogUrl: pageUrl,
      ogType: opts.type || 'website',
      ogSiteName: 'Kairav Studio',
      ogLocale: locale.value === 'id' ? 'id_ID' : 'en_US',
      author: opts.author || 'Kairav Studio Systems Core',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    })

    const idPath = `${defaultBaseUrl}${localePath(route.path, 'id')}`
    const enPath = `${defaultBaseUrl}${localePath(route.path, 'en')}`

    useHead({
      link: [
        { rel: 'canonical', href: opts.canonical || pageUrl },
        { rel: 'alternate', hreflang: 'id', href: idPath },
        { rel: 'alternate', hreflang: 'en', href: enPath },
        { rel: 'alternate', hreflang: 'x-default', href: idPath }
      ]
    })
  }

  const setFaqSchema = (faqs: FaqItem[]) => {
    if (!faqs || faqs.length === 0) return

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer
        }
      }))
    }

    useHead({
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(schema)
        }
      ]
    })
  }

  const setArticleSchema = (article: ArticleOptions) => {
    const pageUrl = `${defaultBaseUrl}${localePath(`/insights/${article.slug}`)}`
    const img = article.image || defaultOgImage

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl
      },
      headline: article.title,
      description: article.description,
      image: img,
      datePublished: article.date,
      dateModified: article.date,
      author: {
        '@type': 'Organization',
        name: article.author || 'Kairav Studio Systems Core',
        url: defaultBaseUrl
      },
      publisher: {
        '@type': 'Organization',
        name: 'Kairav Studio',
        logo: {
          '@type': 'ImageObject',
          url: `${defaultBaseUrl}/logo-mark.avif`
        }
      }
    }

    useHead({
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(schema)
        }
      ]
    })
  }

  return {
    setPageSeo,
    setFaqSchema,
    setArticleSchema
  }
}
