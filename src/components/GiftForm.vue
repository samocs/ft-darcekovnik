<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const title = ref('')
const price = ref(20)

function handleSubmit() {
  if (!title.value.trim()) return
  emit('add', {
    title: title.value,
    price: price.value,
  })
  title.value = ''
  price.value = 20
}
</script>

<template>
  <form class="gift-form" @submit.prevent="handleSubmit">
    <input v-model="title" type="text" placeholder="Nápad na darček" required />
    <input v-model.number="price" type="number" min="0" placeholder="Cena (€)" required />
    <button type="submit" class="btn accent">Pridať darček</button>
  </form>
</template>

<style scoped>
.gift-form {
  display: grid;
  grid-template-columns: 1fr 130px auto;
  gap: 0.5rem;
  margin: 1rem 0 1.25rem;
}

@media (max-width: 600px) {
  .gift-form {
    grid-template-columns: 1fr;
  }
}
</style>