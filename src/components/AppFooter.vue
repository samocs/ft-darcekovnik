<template>
  <footer class="container footer">
    <span class="copy">© 2026 Darčekovník</span>
    <nav class="links" aria-label="Pätička">
      <RouterLink to="/" class="link">Domov</RouterLink>
      <span class="dot" aria-hidden="true">·</span>
      <RouterLink to="/ludia" class="link">Ľudia</RouterLink>
      <span class="dot" aria-hidden="true">·</span>
      <RouterLink to="/darceky" class="link">Darčeky</RouterLink>
    </nav>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 0 1.75rem;
  border-top: 1px solid var(--surface);
  font-size: 0.85rem;
  color: var(--muted);
}

.links {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.link {
  color: var(--muted);
  text-decoration: none;
}

.link:hover,
.link.router-link-exact-active {
  color: var(--accent);
}

.dot {
  opacity: 0.4;
}
</style>