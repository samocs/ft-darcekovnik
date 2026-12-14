<script setup>
import { computed, ref } from 'vue'
import PersonCard from '../components/PersonCard.vue'
import SearchBar from '../components/SearchBar.vue'
import { useDarcekovnikStore } from '../stores/darcekovnik'
import { daysUntilBirthday, plain } from '../utils/format'

const store = useDarcekovnikStore()

const search = ref('')

const filtered = computed(() =>
  store.upcomingPeople.filter((p) => plain(p.name).includes(plain(search.value.trim()))),
)
</script>

<template>
  <h1>Ľudia</h1>
  <div class="toolbar">
    <SearchBar v-model="search" />
  </div>

  <p v-if="!filtered.length" class="lead">Nikoho sa nepodarilo nájsť.</p>
  <div class="grid">
    <PersonCard
      v-for="p in filtered"
      :key="p.id"
      :person="p"
      :days-left="daysUntilBirthday(p.birthday)"
      removable
      @remove="store.removePerson"
    />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.toolbar input {
  flex: 1;
}
</style>