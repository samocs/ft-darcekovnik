<script setup>
import { formatBirthday } from '../utils/format'
import DaysTag from './DaysTag.vue'

const props = defineProps({
  person: { type: Object, required: true },
  daysLeft: { type: Number, required: true },
  removable: { type: Boolean, default: false },
})

const emit = defineEmits(['remove'])
</script>

<template>
  <article class="card">
    <div class="top">
      <DaysTag :days="daysLeft" />
      <button
        v-if="removable"
        type="button"
        class="btn remove-btn"
        @click="emit('remove', props.person.id)"
      >
        Zmazať
      </button>
    </div>

        <h3 class="card-title">
      <RouterLink :to="`/ludia/${person.id}`" class="card-link">
        {{ person.name }}
      </RouterLink>
    </h3>
    <p class="muted">{{ person.relation }}, {{ formatBirthday(person.birthday) }}</p>
    <p class="muted">Rozpočet: {{ person.budget }} €</p>
  </article>
</template>

<style scoped>
.card-link {
  color: inherit;
  text-decoration: none;
}

.card-link:hover {
  color: var(--accent);
}
.card {
  padding: 1.25rem;
  border-radius: var(--radius);
  background: var(--surface);
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.2rem;
}

.remove-btn {
  padding: 0.35rem 0.9rem;
  font-size: 0.85rem;
}

.card-title {
  margin: 1.25rem 0 0.5rem;
  font-size: 1.6rem;
}

.muted {
  margin: 0.2rem 0;
  color: var(--muted);
  font-size: 0.95rem;
}
</style>