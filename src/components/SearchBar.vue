<script setup>
defineProps({
  modelValue: { type: String, required: true },
  placeholder: { type: String, default: 'Hľadaj podľa mena' },
})

const emit = defineEmits(['update:modelValue'])

function onInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <input
    type="search"
    class="search-input"
    :placeholder="placeholder"
    :aria-label="placeholder"
    :value="modelValue"
    @input="onInput"
  />
</template>