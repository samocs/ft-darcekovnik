import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { seedPeople } from '../data/seed'
import { daysUntilBirthday } from '../utils/format'

export const useDarcekovnikStore = defineStore('darcekovnik', () => {
  const people = ref([...seedPeople])
  const upcomingPeople = computed(() =>
    [...people.value].sort((a, b) => daysUntilBirthday(a.birthday) - daysUntilBirthday(b.birthday)),
  )
  return { people, upcomingPeople }
})
