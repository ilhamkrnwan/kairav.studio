<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'light' | 'dark'
  tone?: 'light' | 'dark'
  showMid?: boolean
  midPosition?: string // e.g. "20%"
}

const props = withDefaults(defineProps<Props>(), {
  variant: undefined,
  tone: undefined,
  showMid: true,
  midPosition: '20%'
})

const resolvedVariant = computed(() => props.tone ?? props.variant ?? 'dark')
</script>

<template>
  <div
    class="relative w-full h-px select-none pointer-events-none z-10"
    :class="resolvedVariant === 'light' ? 'bg-[#071415]/10' : 'bg-white/8'"
    aria-hidden="true"
  >
    <span
      class="absolute -top-1.75 left-0 font-mono text-[13px] leading-none"
      :class="resolvedVariant === 'light' ? 'text-[#071415]/35' : 'text-white/35'"
    >+</span>

    <span
      v-if="showMid"
      class="hidden md:block absolute -top-1.75 -translate-x-1/2 font-mono text-[13px] leading-none"
      :style="{ left: midPosition }"
      :class="resolvedVariant === 'light' ? 'text-[#071415]/35' : 'text-white/35'"
    >+</span>

    <span
      class="absolute -top-1.75 right-0 font-mono text-[13px] leading-none"
      :class="resolvedVariant === 'light' ? 'text-[#071415]/35' : 'text-white/35'"
    >+</span>
  </div>
</template>
