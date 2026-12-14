<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { debounce } from 'lodash';

const searchTerm = ref('');
const debounceDelay = 200;

interface Person {
  id: string;
  name: string;
  relation: string;
  birthday: string;
  budget: number;
}

// You'll need to pass the people array from a parent
interface Props {
  people: Person[];
  onSearch: (term: string) => void;
}

const emit = defineEmits<{
  (e: 'update:term', term: string): void;
  (e: 'search', term: string): void;
}>();

const debouncedFilter = debounce((term: string) => {
  emit('update:term', term);
  emit('search', term);
}, debounceDelay);
</script>

<template>
  <div class="search-container">
    <input
      v-model="searchTerm"
      type="search"
      placeholder="Search people..."
      aria-label="Search people"
      @input="debouncedFilter"
    />
    <button @click="clearSearch" aria-label="Clear search">✕</button>
  </div>
</template>

<style scoped>
.search-container {
  position: relative;
  margin: 1rem 0;
}

input {
  width: 100%;
  padding: 0.75rem 2.5rem 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0;
}
</style>
