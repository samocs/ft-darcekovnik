<script setup>
import { computed } from 'vue'
import PersonCard from '../components/PersonCard.vue'
import StatCard from '../components/StatCard.vue'
import { useDarcekovnikStore } from '../stores/darcekovnik'
import { daysLabel, daysUntilBirthday } from '../utils/format'

const store = useDarcekovnikStore()

const next = computed(() => store.upcomingPeople[0])
const soonest = computed(() => store.upcomingPeople.slice(0, 3))
</script>

<template>
  <h1>Nezabudni na žiadne narodeniny</h1>
  <p v-if="next" class="lead">
    Najbližšie oslavuje <strong>{{ next.name }}</strong>
    ({{ daysLabel(daysUntilBirthday(next.birthday)).toLowerCase() }}).
  </p>

  <h2>Prehľad</h2>
  <div class="grid">
    <StatCard label="Oslávenci" :value="store.people.length" />
    <StatCard label="Darčeky na kúpu" :value="store.pendingGiftsCount" accent />
    <StatCard label="Celkový rozpočet" :value="`${store.totalBudget} €`" />
  </div>

  <h2>Najbližšie oslavy</h2>
  <div class="grid">
    <PersonCard
      v-for="p in soonest"
      :key="p.id"
      :person="p"
      :days-left="daysUntilBirthday(p.birthday)"
    />
  </div>
  <RouterLink to="/ludia" class="btn">Všetci ľudia</RouterLink>
</template>