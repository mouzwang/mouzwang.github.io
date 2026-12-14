<script setup lang="ts">
defineProps<{
  step: string
  total: string
  kicker: string
  headline: string
  subline: string
  variant: 'work' | 'craft' | 'journey' | 'writing' | 'contact'
}>()
</script>

<template>
  <div class="paper-scene" :data-variant="variant" aria-hidden="true">
    <div class="paper-card">
      <span class="paper-tape"></span>
      <span class="paper-stamp">{{ kicker }}</span>

      <div class="paper-sketch">
        <!-- Work: iOS App & Code blocks editorial sketch -->
        <svg v-if="variant === 'work'" viewBox="0 0 280 220" fill="none">
          <rect x="34" y="24" width="132" height="172" rx="18" stroke="currentColor" stroke-width="1.6" />
          <line x1="82" y1="38" x2="118" y2="38" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5" />
          <rect x="50" y="54" width="100" height="44" rx="8" stroke="currentColor" stroke-width="1.3" opacity="0.7" />
          <path d="M62 84 L82 68 L100 78 L124 62 L138 72" stroke="var(--vp-c-brand-1)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="50" y="108" width="46" height="42" rx="8" stroke="currentColor" stroke-width="1.3" opacity="0.55" />
          <rect x="104" y="108" width="46" height="42" rx="8" stroke="currentColor" stroke-width="1.3" opacity="0.55" />
          <circle cx="73" cy="129" r="9" stroke="var(--vp-c-brand-1)" stroke-width="1.5" />
          <path d="M116 128 h22 M116 136 h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6" />
          <rect x="148" y="88" width="104" height="86" rx="12" fill="var(--vp-c-bg)" stroke="var(--vp-c-brand-1)" stroke-width="1.6" />
          <path d="M166 114 l10 9 -10 9 M184 132 h22" stroke="var(--vp-c-brand-1)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M166 150 h64 M166 160 h42" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.45" />
        </svg>

        <!-- Craft: Architecture layers + data flow -->
        <svg v-else-if="variant === 'craft'" viewBox="0 0 280 220" fill="none">
          <path d="M140 34 L228 76 L140 118 L52 76 Z" stroke="var(--vp-c-brand-1)" stroke-width="1.7" fill="color-mix(in srgb, var(--vp-c-brand-1) 7%, transparent)" />
          <path d="M52 110 L140 152 L228 110" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7" />
          <path d="M52 142 L140 184 L228 142" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.45" />
          <circle cx="140" cy="76" r="6" fill="var(--vp-c-brand-1)" />
          <circle cx="94" cy="76" r="3" fill="currentColor" opacity="0.4" />
          <circle cx="186" cy="76" r="3" fill="currentColor" opacity="0.4" />
        </svg>

        <!-- Journey: Winding editorial path & milestone pins -->
        <svg v-else-if="variant === 'journey'" viewBox="0 0 280 220" fill="none">
          <path d="M40 178 C 82 178, 72 126, 130 124 C 188 122, 174 64, 238 52" stroke="var(--vp-c-brand-1)" stroke-width="1.8" stroke-dasharray="5 5" stroke-linecap="round" />
          <circle cx="48" cy="177" r="5" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="1.6" />
          <circle cx="114" cy="128" r="5" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="1.6" />
          <circle cx="178" cy="96" r="5" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="1.6" />
          <circle cx="238" cy="52" r="7" fill="var(--vp-c-brand-1)" />
          <circle cx="238" cy="52" r="14" stroke="var(--vp-c-brand-1)" stroke-width="1.2" opacity="0.35" />
          <path d="M42 46 h64 M42 60 h42" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.35" />
        </svg>

        <!-- Writing: Open notebook & fountain pen -->
        <svg v-else-if="variant === 'writing'" viewBox="0 0 280 220" fill="none">
          <path d="M44 52 C 88 42, 118 46, 140 62 C 162 46, 192 42, 236 52 V 170 C 192 160, 162 164, 140 180 C 118 164, 88 160, 44 170 Z" stroke="currentColor" stroke-width="1.5" fill="var(--vp-c-bg)" />
          <line x1="140" y1="62" x2="140" y2="180" stroke="currentColor" stroke-width="1.2" opacity="0.5" />
          <path d="M64 84 h52 M64 102 h46 M64 120 h50 M64 138 h34" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.55" />
          <path d="M162 84 h52 M162 102 h44 M162 120 h50" stroke="var(--vp-c-brand-1)" stroke-width="1.5" stroke-linecap="round" opacity="0.8" />
          <path d="M196 144 l28 -28 l8 8 l-28 28 l-11 3 z" stroke="var(--vp-c-brand-1)" stroke-width="1.5" stroke-linejoin="round" fill="var(--vp-c-bg)" />
        </svg>

        <!-- Contact: Paper airplane / envelope -->
        <svg v-else viewBox="0 0 280 220" fill="none">
          <rect x="48" y="64" width="184" height="114" rx="10" stroke="currentColor" stroke-width="1.5" fill="var(--vp-c-bg)" />
          <path d="M52 68 L140 128 L228 68" stroke="var(--vp-c-brand-1)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M54 172 L106 122 M226 172 L174 122" stroke="currentColor" stroke-width="1.3" opacity="0.45" />
          <path d="M196 36 l36 -10 l-16 32 l-6 -14 z" stroke="var(--vp-c-brand-1)" stroke-width="1.5" stroke-linejoin="round" fill="color-mix(in srgb, var(--vp-c-brand-1) 12%, var(--vp-c-bg))" />
        </svg>
      </div>

      <div class="paper-caption">
        <div class="paper-counter">
          <span>{{ step }}</span>
          <i></i>
          <span>{{ total }}</span>
        </div>
        <p class="paper-headline">{{ headline }}</p>
        <p class="paper-subline">{{ subline }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.paper-scene {
  width: 100%;
  max-width: 440px;
  margin-inline: auto;
}

.paper-card {
  position: relative;
  padding: 34px 28px 28px;
  background:
    repeating-linear-gradient(
      0deg,
      transparent 0 27px,
      color-mix(in srgb, var(--vp-c-brand-1) 6%, transparent) 27px 28px
    ),
    var(--paper-sheet);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  box-shadow: var(--paper-shadow);
  transform: rotate(-1.2deg);
  transition: transform 0.35s ease;
}

.paper-scene[data-variant='craft'] .paper-card,
.paper-scene[data-variant='writing'] .paper-card {
  transform: rotate(1.1deg);
}

@media (prefers-reduced-motion: no-preference) {
  .paper-card:hover {
    transform: rotate(0deg) translateY(-2px);
  }
}

.paper-tape {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%) rotate(-3deg);
  width: 96px;
  height: 24px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 15%, var(--vp-c-bg));
  opacity: 0.72;
  clip-path: polygon(2% 0, 100% 4%, 97% 30%, 100% 60%, 98% 100%, 0 96%, 3% 62%, 0 28%);
}

.paper-stamp {
  position: absolute;
  top: 16px;
  right: 18px;
  padding: 4px 8px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 50%, transparent);
  color: var(--vp-c-brand-1);
  font: 500 9px var(--vp-font-family-mono);
  letter-spacing: 0.14em;
  transform: rotate(5deg);
  opacity: 0.75;
}

.paper-sketch {
  width: 100%;
  color: var(--vp-c-text-1);
  margin: 12px 0 8px;
}

.paper-sketch svg {
  width: 100%;
  height: auto;
  display: block;
}

.paper-caption {
  text-align: center;
  padding-top: 12px;
  border-top: 1px dashed var(--vp-c-divider);
}

.paper-counter {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 500 11px var(--vp-font-family-mono);
  color: var(--vp-c-text-3);
  margin-bottom: 10px;
}

.paper-counter i {
  display: inline-block;
  width: 44px;
  height: 1px;
  background: var(--vp-c-border);
}

.paper-headline {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.5;
}

.paper-subline {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
