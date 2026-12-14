<script setup>
defineProps({
  modelValue: { type: String, required: true },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <input type="search" placeholder="Hľadaj podľa mena" aria-label="Hľadaj podľa mena" :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)" />
</template>
