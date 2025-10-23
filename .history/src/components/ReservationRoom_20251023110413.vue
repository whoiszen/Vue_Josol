<template>
  <form @submit.prevent="submitForm" class="space-y-3 border p-4 rounded max-w-md">
    <p><strong>Room:</strong> {{ room.name }}</p>
    <input v-model="form.name" placeholder="Your Name" class="border p-2 w-full" required />
    <input v-model="form.contact" placeholder="Contact Number" class="border p-2 w-full" required />
    <input v-model="form.date" type="date" class="border p-2 w-full" required />
    <button type="submit" class="bg-green-500 text-white p-2 w-full rounded">Reserve</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
defineProps(['room'])
const emit = defineEmits(['reserved'])

const form = ref({
  name: '',
  contact: '',
  date: '',
})

function submitForm() {
  emit('reserved', form.value)
}
</script>
