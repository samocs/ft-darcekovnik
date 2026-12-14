<script setup>
import { daysLabel } from '../utils/format'

defineProps({
  days: { type: Number, required: true },
})
</script>

<template>
  <span class="tag" :class="{ soon: days <= 14 }">{{ daysLabel(days) }}</span>
</template>

<style scoped>
.tag {
  display: inline-block;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  background: var(--pill);
  font-size: 0.85rem;
  font-weight: 500;
}
.tag.soon {
  background: var(--accent);
  color: var(--on-accent);
}
</style>
