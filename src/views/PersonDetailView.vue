<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DaysTag from '../components/DaysTag.vue'
import GiftForm from '../components/GiftForm.vue'
import GiftItem from '../components/GiftItem.vue'
import StatCard from '../components/StatCard.vue'
import { useDarcekovnikStore } from '../stores/darcekovnik'
import { daysUntilBirthday, formatBirthday } from '../utils/format'

const route = useRoute()
const store = useDarcekovnikStore()

const person = computed(() => store.getPersonById(route.params.id))
const personGifts = computed(() =>
  person.value ? store.giftsByPerson(person.value.id) : [],
)
const spent = computed(() =>
  personGifts.value
    .filter((g) => g.bought)
    .reduce((sum, g) => sum + Number(g.price || 0), 0),
)
const remaining = computed(() =>
  person.value ? person.value.budget - spent.value : 0,
)

function handleAddGift(gift) {
  if (!person.value) return
  store.addGift({ ...gift, personId: person.value.id })
}
</script>

<template>
  <div v-if="person">
    <RouterLink to="/ludia" class="back-link">← Späť na ľudí</RouterLink>

    <div class="detail-head">
      <h1>{{ person.name }}</h1>
      <DaysTag :days="daysUntilBirthday(person.birthday)" />
    </div>
    <p class="lead">
      {{ person.relation }} · narodeniny {{ formatBirthday(person.birthday) }}
    </p>

    <h2>Rozpočet</h2>
    <div class="grid">
      <StatCard label="Rozpočet" :value="`${person.budget} €`" />
      <StatCard label="Minuté" :value="`${spent} €`" />
      <StatCard label="Zostáva" :value="`${remaining} €`" :accent="remaining >= 0" />
    </div>

    <h2>Nápady na darčeky</h2>
    <GiftForm @add="handleAddGift" />

    <p v-if="!personGifts.length" class="lead">Zatiaľ žiadne nápady na darčeky.</p>
    <div class="gift-list">
      <GiftItem
        v-for="g in personGifts"
        :key="g.id"
        :gift="g"
        @toggle="store.toggleGift"
        @remove="store.removeGift"
      />
    </div>
  </div>

  <div v-else>
    <h1>Osoba neexistuje</h1>
    <RouterLink to="/ludia" class="btn">Späť na zoznam</RouterLink>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: 1rem;
  color: var(--muted);
  text-decoration: none;
}

.detail-head {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.gift-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>