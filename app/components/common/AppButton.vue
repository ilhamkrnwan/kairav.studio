<script setup lang="ts">
import { computed, resolveComponent } from 'vue'

interface Props {
  to?: string
  href?: string
  variant?: 'solid' | 'dark' | 'outline' | 'ghost' | 'soft' | 'lime'
  size?: 'sm' | 'md' | 'lg'
  icon?: string
  trailingIcon?: string
  showArrow?: boolean
  block?: boolean
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  target?: string
  rel?: string
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'solid',
  size: 'md',
  showArrow: undefined,
  block: false,
  disabled: false,
  loading: false,
  type: 'button'
})

const localePath = useLocalePath()

const computedTo = computed(() => {
  if (!props.to) return undefined
  if (props.to.startsWith('http') || props.to.startsWith('//') || props.to.startsWith('#') || props.to.startsWith('mailto:') || props.to.startsWith('tel:')) {
    return props.to
  }
  return localePath(props.to)
})

const computedHref = computed(() => {
  return props.href
})

const componentTag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink')
  if (props.href) return 'a'
  return 'button'
})

const shouldShowArrow = computed(() => {
  if (props.showArrow !== undefined) return props.showArrow
  return props.variant === 'lime' || props.variant === 'solid' || props.variant === 'dark'
})

const isExternal = computed(() => {
  return Boolean(props.href) || (props.to && (props.to.startsWith('http') || props.to.startsWith('//')))
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return {
        container: 'text-xs py-1 pl-3.5 pr-1 min-h-[34px] gap-2',
        arrowBox: 'w-6 h-6 text-xs'
      }
    case 'lg':
      return {
        container: 'text-base py-1.5 pl-6 pr-1.5 min-h-[50px] gap-3.5',
        arrowBox: 'w-11 h-11 text-base'
      }
    case 'md':
    default:
      return {
        container: 'text-sm py-1 pl-4.5 pr-1 min-h-[42px] gap-3',
        arrowBox: 'w-9 h-9 text-sm'
      }
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'lime':
      return {
        container: 'bg-[#b6ff5c] text-[#07080b] hover:bg-[#c9ff7f] shadow-[0_4px_20px_rgba(182,255,92,0.25)] hover:shadow-[0_6px_24px_rgba(182,255,92,0.4)]',
        arrowBox: 'bg-[#07080b] text-[#b6ff5c]'
      }
    case 'dark':
      return {
        container: 'bg-[#071415] text-[#f8f5ec] hover:bg-[#12282a] shadow-sm hover:shadow-md border border-white/10 hover:border-white/20',
        arrowBox: 'bg-white/10 text-white group-hover:bg-[#ffffff] group-hover:text-[#07080b]'
      }
    case 'outline':
      return {
        container: 'bg-white/[0.04] text-[#f8f5ec] border border-white/15 hover:border-white/40 hover:bg-white/[0.08]',
        arrowBox: 'bg-white/10 text-current'
      }
    case 'ghost':
      return {
        container: 'bg-transparent text-neutral-400 hover:text-[#f8f5ec] hover:bg-white/[0.04]',
        arrowBox: 'bg-transparent text-current'
      }
    case 'soft':
      return {
        container: 'bg-white/10 text-[#f8f5ec] border border-white/20 hover:bg-white/20 hover:border-white/35',
        arrowBox: 'bg-white/15 text-white'
      }
    case 'solid':
    default:
      return {
        container: 'bg-[#f8f5ec] text-[#07080b] hover:bg-[#ffffff] shadow-[0_4px_20px_rgba(255,255,255,0.15)] hover:shadow-[0_6px_24px_rgba(255,255,255,0.25)]',
        arrowBox: 'bg-[#07080b] text-[#f8f5ec]'
      }
  }
})
</script>

<template>
  <component
    :is="componentTag"
    :to="computedTo"
    :href="computedHref"
    :type="(!computedTo && !computedHref) ? type : undefined"
    :target="isExternal ? (target || '_blank') : target"
    :rel="isExternal ? (rel || 'noopener noreferrer') : rel"
    :disabled="disabled || loading"
    :aria-label="ariaLabel"
    class="app-button group inline-flex items-center justify-between rounded font-(--font-heading) select-none transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[
      `app-button--${variant}`,
      sizeClasses.container,
      variantClasses.container,
      block ? 'w-full' : '',
      variant === 'outline' || variant === 'ghost' ? 'px-4' : ''
    ]"
  >
    <span class="app-button__content inline-flex items-center gap-2 truncate">
      <!-- Loading Spinner -->
      <svg
        v-if="loading"
        class="animate-spin -ml-1 mr-2 h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>

      <!-- Leading Icon -->
      <slot name="leading">
        <UIcon v-if="icon && !loading" :name="icon" class="text-base shrink-0" />
      </slot>

      <!-- Default Content -->
      <slot />
    </span>

    <!-- Trailing Arrow Box -->
    <span
      v-if="shouldShowArrow && !loading"
      class="app-button__arrow inline-flex items-center justify-center rounded shrink-0 transition-all duration-200 ml-2 group-hover:translate-x-0.5"
      :class="[sizeClasses.arrowBox, variantClasses.arrowBox]"
      aria-hidden="true"
    >
      <slot name="arrow">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </slot>
    </span>

    <!-- Optional Trailing Custom Icon -->
    <span v-else-if="trailingIcon && !loading" class="ml-2 shrink-0">
      <UIcon :name="trailingIcon" class="text-base" />
    </span>
  </component>
</template>

<style scoped>
.app-button {
  text-decoration: none;
}

.app-button__content {
  color: inherit !important;
}

.app-button--dark {
  background-color: #071415 !important;
  color: #f8f5ec !important;
}

.app-button--dark:hover {
  background-color: #12282a !important;
  color: #ffffff !important;
}

.app-button--lime {
  background-color: #b6ff5c !important;
  color: #07080b !important;
}

.app-button--lime:hover {
  background-color: #c9ff7f !important;
  color: #07080b !important;
}

.app-button--solid {
  background-color: #f8f5ec !important;
  color: #07080b !important;
}

.app-button--solid:hover {
  background-color: #ffffff !important;
  color: #07080b !important;
}

.app-button--outline {
  color: #f8f5ec !important;
}

.app-button--outline:hover {
  color: #ffffff !important;
}

.app-button--soft {
  color: #f8f5ec !important;
}

.app-button--soft:hover {
  color: #ffffff !important;
}

.app-button--ghost {
  color: #a3a3a3 !important;
}

.app-button--ghost:hover {
  color: #f8f5ec !important;
}
</style>
