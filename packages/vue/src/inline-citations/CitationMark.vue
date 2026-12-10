<script setup lang="ts">
defineProps<{ index: number | string }>();
</script>
<template>
  <sup class="aui-citations__sup">[{{ index }}]</sup>
</template>
