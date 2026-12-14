<script setup>
import PersonCard from '../components/PersonCard.vue'
import { useDarcekovnikStore } from '../stores/darcekovnik'
import { daysUntilBirthday } from '../utils/format'
import SearchBar from '../components/SearchBar.vue';

const store = useDarcekovnikStore()
</script>

<template>

  <h1>Ľudia</h1>
  <div class="grid">
    <PersonCard
      v-for="p in store.upcomingPeople"
      :key="p.id"
      :person="p"
      :days-left="daysUntilBirthday(p.birthday)"
    />
  </div>
</template>
