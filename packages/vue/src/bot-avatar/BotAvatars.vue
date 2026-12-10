<script setup lang="ts">
import BotAvatar from "./BotAvatar.vue";
withDefaults(defineProps<{ class?: string; glyphs?: string[] }>(), {
  class: "",
  glyphs: () => ["✦", "◎", "△", "⬡", "◈"],
});
</script>
<template>
  <div :class="['aui-bot-avatars', $props.class]">
    <BotAvatar
      v-for="(g, i) in glyphs"
      :key="g"
      :glyph="g"
      :style="{ animationDelay: `${i * 0.15}s` }"
    />
  </div>
</template>
