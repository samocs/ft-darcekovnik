<script setup>
import { computed, ref } from 'vue'
import PersonCard from '../components/PersonCard.vue'
import PersonForm from '../components/PersonForm.vue'
import SearchBar from '../components/SearchBar.vue'
import { useDarcekovnikStore } from '../stores/darcekovnik'
import { daysUntilBirthday, plain } from '../utils/format'

const store = useDarcekovnikStore()

const search = ref('')
const relationFilter = ref('Všetci')

const filtered = computed(() =>
  store.upcomingPeople.filter((p) => {
    const matchesName = plain(p.name).includes(plain(search.value.trim()))
    const matchesRelation =
      relationFilter.value === 'Všetci' || p.relation === relationFilter.value
    return matchesName && matchesRelation
  }),
)
</script>

<template>
  <h1>Ľudia</h1>

  <PersonForm @add="store.addPerson" />

  <div class="toolbar">
    <SearchBar v-model="search" class="toolbar-search" />
    <select v-model="relationFilter" class="toolbar-select" aria-label="Filter vzťahu">
      <option value="Všetci">Všetky vzťahy</option>
      <option value="Rodina">Rodina</option>
      <option value="Priatelia">Priatelia</option>
      <option value="Kolegovia">Kolegovia</option>
    </select>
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
  flex-wrap: wrap;
}

.toolbar-search {
  flex: 1 1 240px;
}

.toolbar-select {
  flex: 0 1 200px;
}
</style>