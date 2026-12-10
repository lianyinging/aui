<script setup lang="ts">
import { ref } from "vue";
import "../styles/tokens.css";
import "./code-block.css";

const props = withDefaults(
  defineProps<{
    class?: string;
    language?: string;
    code?: string;
    copyLabel?: string;
    copiedLabel?: string;
  }>(),
  {
    language: "typescript",
    code: `const token = await jwt.verify(\n  value,\n  secret,\n  { algorithms: ["HS256"] }\n);`,
    copyLabel: "复制",
    copiedLabel: "已复制",
    class: "",
  },
);

const copied = ref(false);
async function onCopy() {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 1200);
  } catch {}
}
</script>
<template>
  <div :class="['aui-code-block', $props.class]">
    <div class="aui-code-block__header">
      <span>{{ language }}</span>
      <button type="button" class="aui-code-block__copy" @click="onCopy">
        {{ copied ? copiedLabel : copyLabel }}
      </button>
    </div>
    <pre class="aui-code-block__pre"><code>{{ code }}</code></pre>
  </div>
</template>
