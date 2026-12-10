<script setup lang="ts">
import "../styles/tokens.css";
import "./data-table.css";
withDefaults(
  defineProps<{ class?: string; columns?: string[]; rows?: (string | number)[][] }>(),
  {
    class: "",
    columns: () => ["模型", "延迟", "成本"],
    rows: () => [
      ["Flash", "180ms", "$"],
      ["Pro", "920ms", "$$"],
      ["Ultra", "2.1s", "$$$"],
    ],
  },
);
</script>
<template>
  <div :class="['aui-data-table', $props.class]">
    <table>
      <thead>
        <tr>
          <th v-for="c in columns" :key="c">{{ c }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i">
          <td v-for="(cell, j) in row" :key="j">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
