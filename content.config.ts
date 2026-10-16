import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/**'
    }),
    projects: defineCollection({
      type: 'page',
      source: 'projects/**'
    }),
    services: defineCollection({
      type: 'page',
      source: 'services/**'
    })
  }
})
