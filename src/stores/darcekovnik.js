import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { seedGifts, seedPeople } from '../data/seed'
import { daysUntilBirthday } from '../utils/format'

export const useDarcekovnikStore = defineStore(
  'darcekovnik',
  () => {
    const people = ref([...seedPeople])
    const gifts = ref([...seedGifts])

    const upcomingPeople = computed(() =>
      [...people.value].sort(
        (a, b) => daysUntilBirthday(a.birthday) - daysUntilBirthday(b.birthday),
      ),
    )

    const totalBudget = computed(() =>
      people.value.reduce((sum, p) => sum + Number(p.budget || 0), 0),
    )

    const totalSpent = computed(() =>
      gifts.value
        .filter((g) => g.bought)
        .reduce((sum, g) => sum + Number(g.price || 0), 0),
    )

    const pendingGiftsCount = computed(
      () => gifts.value.filter((g) => !g.bought).length,
    )

    function getPersonById(id) {
      return people.value.find((p) => p.id === id)
    }

    function giftsByPerson(personId) {
      return gifts.value.filter((g) => g.personId === personId)
    }

    function addPerson(person) {
      people.value.push({
        id: `p-${Date.now()}`,
        name: person.name.trim(),
        relation: person.relation,
        birthday: person.birthday,
        budget: Number(person.budget) || 0,
      })
    }

    function removePerson(id) {
      people.value = people.value.filter((p) => p.id !== id)
      gifts.value = gifts.value.filter((g) => g.personId !== id)
    }

    function addGift(gift) {
      gifts.value.push({
        id: `g-${Date.now()}`,
        personId: gift.personId,
        title: gift.title.trim(),
        price: Number(gift.price) || 0,
        bought: false,
      })
    }

    function toggleGift(id) {
      const gift = gifts.value.find((g) => g.id === id)
      if (gift) gift.bought = !gift.bought
    }

    function removeGift(id) {
      gifts.value = gifts.value.filter((g) => g.id !== id)
    }

    return {
      people,
      gifts,
      upcomingPeople,
      totalBudget,
      totalSpent,
      pendingGiftsCount,
      getPersonById,
      giftsByPerson,
      addPerson,
      removePerson,
      addGift,
      toggleGift,
      removeGift,
    }
  },
  {
    persist: true,
  },
)