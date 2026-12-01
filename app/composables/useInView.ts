import type { ComponentPublicInstance } from 'vue'

/**
 * True once `target` is 20% in view, and stays true. Replaces motion-v's
 * useInView, which cost a 42kB (brotli) chunk on every page.
 * `target` may be a component (e.g. a <v-row> ref); its root element is observed.
 */
export function useInView(target: () => Element | ComponentPublicInstance | null | undefined) {
  const inView = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const t = target()
    const el = t instanceof Element
      ? t
      : t?.$el
    // A text/comment root can't be observed; show it rather than hide it forever.
    if (!(el instanceof Element)) {
      inView.value = true
      return
    }
    observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        inView.value = true
        observer?.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(el)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return inView
}
