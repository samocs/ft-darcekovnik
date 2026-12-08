<template>
  <header class="header">
    <div class="container header__inner">
      <RouterLink to="/" class="brand">Darčekovník</RouterLink>
      <nav>
        <RouterLink to="/">Domov</RouterLink>
        <RouterLink to="/ludia">Ľudia</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: var(--brand);
  color: #fff;
}

.header__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 0;
}

.brand {
  color: #fff;
  font-weight: 800;
  font-size: 1.3rem;
  text-decoration: none;
}

nav {
  display: flex;
  gap: 1rem;
}

nav a {
  color: #cfe8e0;
  text-decoration: none;
}

nav a.router-link-active {
  color: #fff;
}
</style>
