// Runs the prototype's kit scripts (public/kit) once the page is hydrated, in the prototype's order.
// A page adds its own with definePageMeta({ kit: ['mascot/float.js'] }).
// ponytail: links are full page loads (plain <a>), so every page runs the kit once on a fresh document.
// Client-side navigation would need an init/destroy per route inside each kit script.
export default defineNuxtPlugin((nuxtApp) => {
  // app:mounted comes before async layouts finish hydrating; suspense:resolve comes after
  let done = false
  nuxtApp.hook('app:suspense:resolve', () => {
    if (done) return
    done = true
    const extra = (nuxtApp.$router.currentRoute.value.meta.kit as string[] | undefined) ?? []
    const classic = ['backgrounds/backgrounds.js', 'mascot/mascot.js', ...extra, 'site.js']
    const modules = ['system.js', 'motion/motion.js', 'layout/layout.js']
    for (const src of classic) add(src)
    for (const src of modules) add(src, true)
  })
})

function add(src: string, module = false) {
  const s = document.createElement('script')
  s.src = `/kit/${src}`
  if (module) s.type = 'module'
  s.async = false // keep insertion order, like the prototype's defer and module scripts
  document.body.append(s)
}
