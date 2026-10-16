<script setup lang="ts">
import AppButton from './AppButton.vue'

interface Props {
  tag?: string
  eyebrow?: string
  title: string
  description?: string
  ctaText?: string
  ctaTo?: string
  ctaHref?: string
  ctaVariant?: 'solid' | 'dark' | 'outline' | 'ghost' | 'soft'
  theme?: 'dark' | 'light'
}

withDefaults(defineProps<Props>(), {
  ctaVariant: 'solid',
  theme: 'dark'
})
</script>

<template>
  <div
    class="flex flex-col gap-7 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between"
    :class="theme === 'light' ? 'text-[#071415]' : 'text-[#f8f5ec]'"
  >
    <div class="max-w-2xl">
      <span
        v-if="eyebrow"
        class="inline-block font-mono text-xs font-semibold uppercase tracking-widest mb-3"
        :class="theme === 'light' ? 'text-[#4f7d18]' : 'text-[#22c55e]'"
      >
        {{ eyebrow }}
      </span>

      <h2
        class="font-(--font-heading) text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.15] m-0"
        :class="theme === 'light' ? 'text-[#071415]' : 'text-[#f8f5ec]'"
      >
        <slot name="title">{{ title }}</slot>
      </h2>

      <p
        v-if="description"
        class="mt-3 text-base sm:text-lg leading-relaxed m-0"
        :class="theme === 'light' ? 'text-[#4a5658]' : 'text-neutral-400'"
      >
        <slot name="description">{{ description }}</slot>
      </p>
    </div>

    <!-- Right Side CTA or Custom Slot -->
    <div v-if="ctaText && (ctaTo || ctaHref)" class="shrink-0 self-start lg:self-end">
      <AppButton
        :to="ctaTo"
        :href="ctaHref"
        :variant="ctaVariant || (theme === 'light' ? 'dark' : 'solid')"
      >
        {{ ctaText }}
      </AppButton>
    </div>
    <div v-else-if="$slots.action" class="shrink-0 self-start lg:self-end">
      <slot name="action" />
    </div>
  </div>
</template>
