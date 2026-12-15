export const seedPeople = [
  { id: 'p1', name: 'Mama', relation: 'Rodina', birthday: '1966-03-14', budget: 80 },
  { id: 'p2', name: 'Ocko', relation: 'Rodina', birthday: '1964-12-19', budget: 60 },
  { id: 'p3', name: 'Lucia', relation: 'Priatelia', birthday: '1999-12-08', budget: 50 },
  { id: 'p4', name: 'Martin', relation: 'Kolegovia', birthday: '1995-01-27', budget: 30 },
]

export const seedGifts = [
  { id: 'g1', personId: 'p1', title: 'Kniha receptov', price: 24, bought: true },
  { id: 'g2', personId: 'p1', title: 'Sada čajov', price: 18, bought: false },
  { id: 'g3', personId: 'p2', title: 'Termohrnček', price: 29, bought: false },
  { id: 'g4', personId: 'p3', title: 'Vonná sviečka', price: 19, bought: true },
  { id: 'g5', personId: 'p4', title: 'Výberová káva', price: 15, bought: false },
]