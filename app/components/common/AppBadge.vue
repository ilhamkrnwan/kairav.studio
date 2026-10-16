<script setup lang="ts">
interface Props {
  label?: string
  color?: 'primary' | 'neutral' | 'secondary' | 'success' | 'warning' | 'error'
  variant?: 'outline' | 'subtle' | 'solid'
  dot?: boolean
  dotPulse?: boolean
  size?: 'xs' | 'sm' | 'md'
  uppercase?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
  variant: 'outline',
  dot: false,
  dotPulse: false,
  size: 'sm',
  uppercase: true
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'xs':
      return 'text-[10px] px-2 py-0.5 gap-1.5'
    case 'md':
      return 'text-xs px-3 py-1 gap-2'
    case 'sm':
    default:
      return 'text-[11px] px-2.5 py-0.5 gap-1.5'
  }
})

const variantClasses = computed(() => {
  if (props.color === 'primary') {
    switch (props.variant) {
      case 'solid':
        return 'bg-[#22c55e] text-[#07080b] font-bold'
      case 'subtle':
        return 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20'
      case 'outline':
      default:
        return 'border border-[#22c55e]/40 text-[#22c55e] bg-[#22c55e]/5'
    }
  }

  if (props.color === 'secondary') {
    switch (props.variant) {
      case 'solid':
        return 'bg-[#7c3aed] text-white font-bold'
      case 'subtle':
        return 'bg-[#7c3aed]/10 text-[#a78bfa] border border-[#7c3aed]/20'
      case 'outline':
      default:
        return 'border border-[#7c3aed]/40 text-[#a78bfa] bg-[#7c3aed]/5'
    }
  }

  // neutral (default blueprint style)
  switch (props.variant) {
    case 'solid':
      return 'bg-neutral-800 text-neutral-100 font-bold'
    case 'subtle':
      return 'bg-white/5 text-neutral-300 border border-white/10'
    case 'outline':
    default:
      return 'border border-white/15 text-neutral-300 bg-white/[0.03]'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full font-mono font-medium tracking-wider select-none transition-colors"
    :class="[
      sizeClasses,
      variantClasses,
      uppercase ? 'uppercase' : ''
    ]"
  >
    <span
      v-if="dot"
      class="w-1.5 h-1.5 rounded-full shrink-0"
      :class="[
        color === 'primary' ? 'bg-[#22c55e]' : (color === 'secondary' ? 'bg-[#7c3aed]' : 'bg-neutral-400'),
        dotPulse ? 'animate-pulse' : ''
      ]"
      aria-hidden="true"
    />
    <slot>{{ label }}</slot>
  </span>
</template>
