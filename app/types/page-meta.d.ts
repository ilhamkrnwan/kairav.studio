declare module '#app' {
  interface PageMeta {
    /** extra public/kit scripts this page runs, see plugins/kit.client.ts */
    kit?: string[]
  }
}
export {}
