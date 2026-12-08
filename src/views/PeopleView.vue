<script setup>
import PersonCard from '../components/PersonCard.vue'
import { useDarcekovnikStore } from '../stores/darcekovnik'
import { daysUntilBirthday } from '../utils/format'

const store = useDarcekovnikStore()
</script>

<template>
  <h1>Ľudia</h1>
  <!-- TODO: vyhľadávanie a tlačidlo na pridanie osoby -->
  <div class="grid">
    <PersonCard
      v-for="p in store.upcomingPeople"
      :key="p.id"
      :person="p"
      :days-left="daysUntilBirthday(p.birthday)"
    />
  </div>
</template>
