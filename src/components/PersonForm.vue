<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const name = ref('')
const relation = ref('Rodina')
const birthday = ref('')
const budget = ref(50)

function handleSubmit() {
  if (!name.value.trim() || !birthday.value) return
  emit('add', {
    name: name.value,
    relation: relation.value,
    birthday: birthday.value,
    budget: budget.value,
  })
  name.value = ''
  relation.value = 'Rodina'
  birthday.value = ''
  budget.value = 50
}
</script>

<template>
  <form class="form-grid" @submit.prevent="handleSubmit">
    <input v-model="name" type="text" placeholder="Meno (napr. Peter)" required />
    <select v-model="relation" aria-label="Vzťah">
      <option value="Rodina">Rodina</option>
      <option value="Priatelia">Priatelia</option>
      <option value="Kolegovia">Kolegovia</option>
    </select>
    <input v-model="birthday" type="date" aria-label="Dátum narodenia" required />
    <input v-model.number="budget" type="number" min="0" placeholder="Rozpočet (€)" required />
    <button type="submit" class="btn accent">Pridať osobu</button>
  </form>
</template>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}
</style>