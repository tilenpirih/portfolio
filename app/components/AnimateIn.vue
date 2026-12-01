<script setup lang="ts">
import { Comment } from 'vue'

type Preset = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'flip-up' | 'slide-left'

const {
  preset = 'fade-up',
  delay = 0,
  as = 'div',
  asChild = false,
  immediate = false,
} = defineProps<{
  preset?: Preset
  /** Seconds. Stagger a list by passing index * 0.08 or so. */
  delay?: number
  /** Tag to render. Pass a heading (`h1`..`h6`) where the slotted text is one:
      the text-h* classes only look like headings, they don't announce as one. */
  as?: string
  /** Animate the slotted element itself instead of wrapping it in a div.
      Needed where a wrapper would break layout, e.g. a v-col inside a v-row. */
  asChild?: boolean
  /** Animate on load instead of when scrolled into view. Use this for anything
      above the fold: a scroll-triggered element ships paused at its first
      keyframe (invisible) and only starts once the page has hydrated and the
      observer has fired — which pins FCP and LCP to the whole bundle. */
  immediate?: boolean
}>()

const slots = useSlots()
// Dev keeps template comments, so skip any that precede the real child.
const child = () => slots.default?.().find(v => v.type !== Comment)

const root = useTemplateRef('root')
const inView = useInView(() => root.value)
// Both paths are the same CSS animation; scroll-triggered ones are just held
// paused (on the `from` keyframe, via fill-mode) until they come into view.
const bind = computed(() => ({
  class: [
    'animateIn',
    `animateIn--${preset}`,
    { 'animateIn--waiting': !immediate && !inView.value },
  ],
  style: delay
    ? { animationDelay: `${delay}s` }
    : undefined,
}))
</script>

<template>
  <!-- <component :is> given a vnode clones it with these props merged in. -->
  <component :is="child()" v-if="asChild" ref="root" v-bind="bind" />
  <component :is="as" v-else ref="root" v-bind="bind">
    <slot />
  </component>
</template>

<style scoped lang="scss">
/* Named after the direction the element travels *toward*, so `fade-up` starts
   low and rises. */
.animateIn {
  animation-duration: 0.6s;
  animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  animation-fill-mode: both;
}
.animateIn--waiting {
  animation-play-state: paused;
}

.animateIn--fade-up {
  animation-name: animateInFadeUp;
}
.animateIn--fade-down {
  animation-name: animateInFadeDown;
}
.animateIn--fade-left {
  animation-name: animateInFadeLeft;
}
.animateIn--fade-right {
  animation-name: animateInFadeRight;
}
.animateIn--flip-up {
  animation-name: animateInFlipUp;
}
/* Moves without fading. Chrome will not settle an LCP candidate while the
   element is still animating its opacity, so fading the LCP element in costs
   you the whole animation duration in LCP. Use this preset on it instead. */
.animateIn--slide-left {
  animation-name: animateInSlideLeft;
}

/* No `to`: it defaults to the element's own computed style, i.e. fully visible. */
@keyframes animateInFadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
}
@keyframes animateInFadeDown {
  from {
    opacity: 0;
    transform: translateY(-40px);
  }
}
@keyframes animateInFadeLeft {
  from {
    opacity: 0;
    transform: translateX(40px);
  }
}
@keyframes animateInFadeRight {
  from {
    opacity: 0;
    transform: translateX(-40px);
  }
}
@keyframes animateInFlipUp {
  from {
    opacity: 0;
    transform: perspective(1000px) rotateX(-50deg);
  }
}
@keyframes animateInSlideLeft {
  from {
    transform: translateX(40px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animateIn {
    animation: none;
  }
}
</style>
