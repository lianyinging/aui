<script setup lang="ts">
import Orb from "./Orb.vue";
import { ORB_VARIANTS, type OrbVariant } from "./variants";

const props = defineProps<{
  class?: string;
  variants?: readonly OrbVariant[];
}>();

const list = props.variants ?? ORB_VARIANTS;
</script>

<template>
  <div :class="['aui-orbs', $props.class]" aria-label="状态光球变体">
    <Orb v-for="v in list" :key="v" :variant="v" />
  </div>
</template>
