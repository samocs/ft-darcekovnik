<script setup>
import { computed, ref } from 'vue'
import GiftItem from '../components/GiftItem.vue'
import SearchBar from '../components/SearchBar.vue'
import StatCard from '../components/StatCard.vue'
import { useDarcekovnikStore } from '../stores/darcekovnik'
import { plain } from '../utils/format'

const store = useDarcekovnikStore()

const search = ref('')
const statusFilter = ref('all')

const filteredGifts = computed(() =>
  store.gifts.filter((g) => {
    const matchesText = plain(g.title).includes(plain(search.value.trim()))
    const matchesStatus =
      statusFilter.value === 'all' ||
      (statusFilter.value === 'pending' && !g.bought) ||
      (statusFilter.value === 'bought' && g.bought)
    return matchesText && matchesStatus
  }),
)

function personName(personId) {
  return store.getPersonById(personId)?.name ?? ''
}
</script>

<template>
  <h1>Darčeky</h1>

  <div class="grid">
    <StatCard label="Všetky nápady" :value="store.gifts.length" />
    <StatCard label="Ostáva kúpiť" :value="store.pendingGiftsCount" accent />
    <StatCard label="Minuté spolu" :value="`${store.totalSpent} €`" />
  </div>

  <div class="toolbar">
    <SearchBar
      v-model="search"
      placeholder="Hľadaj darček"
      class="toolbar-search"
    />
    <select v-model="statusFilter" class="toolbar-select" aria-label="Stav darčeka">
      <option value="all">Všetky</option>
      <option value="pending">Ostáva kúpiť</option>
      <option value="bought">Kúpené</option>
    </select>
  </div>

  <p v-if="!filteredGifts.length" class="lead">Žiadne darčeky nezodpovedajú filtru.</p>
  <div class="gift-list">
    <GiftItem
      v-for="g in filteredGifts"
      :key="g.id"
      :gift="g"
      :person-name="personName(g.personId)"
      @toggle="store.toggleGift"
      @remove="store.removeGift"
    />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 0.5rem;
  margin: 1.5rem 0 1rem;
  flex-wrap: wrap;
}

.toolbar-search {
  flex: 1 1 240px;
}

.toolbar-select {
  flex: 0 1 200px;
}

.gift-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>