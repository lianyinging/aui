
<script setup lang="ts">
import type { CSSProperties } from "vue";
import "../styles/tokens.css";
import "./orbs.css";
import type { OrbVariant } from "./variants";

withDefaults(
  defineProps<{
    class?: string;
    variant?: OrbVariant;
    style?: CSSProperties;
  }>(),
  { class: "", variant: "dots" },
);
</script>

<template>
  <span :class="['aui-orb', $props.class]" :style="style" aria-hidden="true">
    <span v-if="variant === 'dots'" class="aui-orb__dots">
      <span v-for="n in 3" :key="n" class="aui-orb__dot" :style="{ animationDelay: `${(n - 1) * 0.15}s` }" />
    </span>
    <span v-else-if="variant === 'ring'" class="aui-orb__ring" />
    <span v-else-if="variant === 'pulse'" class="aui-orb__pulse" />
    <span v-else-if="variant === 'bars'" class="aui-orb__bars">
      <span
        v-for="(h, n) in [0.4, 1, 0.65, 0.85]"
        :key="n"
        class="aui-orb__bar"
        :style="{ height: `${h * 100}%`, animationDelay: `${n * 0.1}s` }"
      />
    </span>
    <span v-else-if="variant === 'spin'" class="aui-orb__spin-box" />
    <span v-else-if="variant === 'arc'" class="aui-orb__arc">
      <span class="aui-orb__arc-track" />
      <span class="aui-orb__arc-spin" />
    </span>
    <span v-else-if="variant === 'grid'" class="aui-orb__grid">
      <span v-for="n in 4" :key="n" class="aui-orb__grid-cell" :style="{ animationDelay: `${(n - 1) * 0.12}s` }" />
    </span>
    <span v-else-if="variant === 'bloom'" class="aui-orb__bloom">
      <span class="aui-orb__bloom-ring" />
      <span class="aui-orb__bloom-core" />
    </span>
    <span v-else-if="variant === 'dash'" class="aui-orb__dash">
      <span v-for="n in 3" :key="n" class="aui-orb__dash-item" :style="{ animationDelay: `${(n - 1) * 0.15}s` }" />
    </span>
    <span v-else-if="variant === 'orbit'" class="aui-orb__orbit">
      <span class="aui-orb__orbit-core" />
      <span class="aui-orb__orbit-spin"><span class="aui-orb__orbit-dot" /></span>
    </span>
    <span v-else-if="variant === 'wave'" class="aui-orb__wave">
      <span
        v-for="(h, n) in [0.5, 1, 0.7, 0.9, 0.55]"
        :key="n"
        class="aui-orb__wave-bar"
        :style="{ height: `${h * 100}%`, animationDelay: `${n * 0.08}s` }"
      />
    </span>
    <span v-else-if="variant === 'square'" class="aui-orb__square" />
    <span v-else-if="variant === 'tri'" class="aui-orb__tri" />
    <span v-else-if="variant === 'hex'" class="aui-orb__hex" />
    <span v-else-if="variant === 'spark'" class="aui-orb__spark">
      <span style="left:50%;top:0;width:1.5px;height:6px;transform:translateX(-50%)" />
      <span style="left:50%;bottom:0;width:1.5px;height:6px;transform:translateX(-50%)" />
      <span style="left:0;top:50%;width:6px;height:1.5px;transform:translateY(-50%)" />
      <span style="right:0;top:50%;width:6px;height:1.5px;transform:translateY(-50%)" />
    </span>
    <span v-else-if="variant === 'coil'" class="aui-orb__coil" />
    <span v-else-if="variant === 'scan'" class="aui-orb__scan"><span class="aui-orb__scan-line" /></span>
    <span v-else-if="variant === 'glow'" class="aui-orb__glow" />
    <span v-else-if="variant === 'tick'" class="aui-orb__tick">…</span>
    <span v-else-if="variant === 'fade'" class="aui-orb__fade">
      <span v-for="(o, n) in [0.9, 0.55, 0.25]" :key="n" class="aui-orb__fade-dot" :style="{ opacity: o }" />
    </span>
    <span v-else-if="variant === 'cross'" class="aui-orb__cross" />
    <span v-else-if="variant === 'petal'" class="aui-orb__petal">
      <span v-for="deg in [0, 60, 120]" :key="deg" :style="{ transform: `rotate(${deg}deg)` }" />
    </span>
    <span v-else-if="variant === 'ladder'" class="aui-orb__ladder">
      <span v-for="(width, n) in [14, 10, 6]" :key="n" :style="{ width: width + 'px', animationDelay: `${n * 0.1}s` }" />
    </span>
    <span v-else-if="variant === 'radar'" class="aui-orb__radar"><span class="aui-orb__radar-arm" /></span>
    <span v-else class="aui-orb__atom">
      <span class="aui-orb__atom-core" />
      <span class="aui-orb__atom-ring" />
    </span>
  </span>
</template>
