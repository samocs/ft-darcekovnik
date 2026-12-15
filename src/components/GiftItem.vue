<script setup>
const props = defineProps({
  gift: { type: Object, required: true },
  personName: { type: String, default: '' },
})

const emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <div class="gift-item" :class="{ bought: gift.bought }">
    <label class="gift-main">
      <input
        type="checkbox"
        class="gift-check"
        :checked="gift.bought"
        @change="emit('toggle', props.gift.id)"
      />
      <span>
        <span class="gift-title">{{ gift.title }}</span>
        <span v-if="personName" class="gift-meta"> · {{ personName }}</span>
      </span>
    </label>

    <div class="gift-actions">
      <span class="gift-price">{{ gift.price }} €</span>
      <button
        type="button"
        class="btn gift-remove"
        @click="emit('remove', props.gift.id)"
      >
        Zmazať
      </button>
    </div>
  </div>
</template>

<style scoped>
.gift-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 1.15rem;
  border-radius: var(--radius);
  background: var(--surface);
}

.gift-main {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
}

.gift-check {
  width: 1.15rem;
  height: 1.15rem;
  accent-color: var(--accent);
}

.gift-item.bought .gift-title {
  text-decoration: line-through;
  color: var(--muted);
}

.gift-meta {
  color: var(--muted);
  font-size: 0.9rem;
}

.gift-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.gift-price {
  font-weight: 500;
  white-space: nowrap;
}

.gift-remove {
  padding: 0.35rem 0.9rem;
  font-size: 0.85rem;
}
</style>