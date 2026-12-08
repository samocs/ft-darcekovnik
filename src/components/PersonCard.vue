<script setup>
import { daysLabel, formatBirthday } from '../utils/format'

defineProps({
  person: Object,
  daysLeft: Number,
})
</script>

<template>
  <div class="card">
    <p class="tag">{{ daysLabel(daysLeft) }}</p>
    <h3>{{ person.name }}</h3>
    <p class="muted">{{ person.relation }}, {{ formatBirthday(person.birthday) }}</p>
    <p class="muted">Rozpočet: {{ person.budget }} €</p>
  </div>
</template>

<style scoped>
.card{
  background: var(--surface);
  border-radius: 10px;
  padding: 1rem;
  border-bottom: 5px solid var(--brand);
  transition: box-shadow .3s ease;
}
.card:hover{
  box-shadow: 0 4px 12px rgba(0,0,0,.15);
}
.card h3{
  margin: .4rem 0;
}
.tag{
  margin: 0;
  font-size: .85rem;
  font-weight: 700;
  color: var(--accent);
}
.muted{
  margin: .2rem 0;
  color: var(--muted);
  font-size: .9rem;
}
</style>


