<template>
  <div
    class="border p-3 rounded shadow hover:shadow-lg transition"
    :class="{
      'bg-green-100': room.status === 'available',
      'bg-red-100': room.status === 'occupied',
    }"
  >
    <h3 class="text-lg font-bold">{{ room.name }}</h3>
    <p>₱{{ room.price }} / month</p>
    <p>Capacity: {{ room.capacity }}</p>
    <p>
      Status: <strong>{{ room.status }}</strong>
    </p>
    <button
      v-if="room.status === 'available'"
      @click="$emit('reserve-room', room)"
      class="mt-2 bg-blue-500 text-white px-4 py-1 rounded"
    >
      Reserve
    </button>
  </div>
</template>

<script setup>
defineProps(['room'])
defineEmits(['reserve-room'])
</script>
