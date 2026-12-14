<script setup>
import { formatBirthday } from '../utils/format'
import DaysTag from './DaysTag.vue'

defineProps({
  person: { type: Object, required: true },
  daysLeft: { type: Number, required: true },
  removable: { type: Boolean, default: false },
})

defineEmits(['remove'])
</script>

<template>
  <article class="card">
    <div class="top">
      <DaysTag :days="daysLeft" />
    </div>
    <h3>{{ person.name }}</h3>
    <p class="muted">{{ person.relation }}, {{ formatBirthday(person.birthday) }}</p>
    <p class="muted">Rozpočet: {{ person.budget }} €</p>
  </article>
</template>

<style scoped>
.card {
  padding: 1.25rem;
  border-radius: var(--radius);
  background: var(--surface);
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 2.2rem;
}

.top .btn {
  padding: 0.35rem 0.9rem;
  font-size: 0.85rem;
}

h3 {
  margin: 1.25rem 0 0.5rem;
  font-size: 1.6rem;
}

.muted {
  margin: 0.2rem 0;
  color: var(--muted);
  font-size: 0.95rem;
}
</style>