<template>
  <header class="container header">
    <RouterLink to="/" class="brand">Darčekovník</RouterLink>
    <nav>
      <RouterLink to="/">Domov</RouterLink>
      <RouterLink to="/ludia">Ľudia</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
}

.brand {
  color: var(--ink);
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  text-decoration: none;
}

nav {
  display: flex;
  gap: 0.25rem;
}

nav a {
  padding: 0.55rem 1.1rem;
  border-radius: 999px;
  color: var(--ink);
  font-weight: 500;
  text-decoration: none;
}

nav a.router-link-exact-active {
  background: var(--accent);
  color: var(--on-accent);
}
</style>
