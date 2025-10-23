<template>
  <div>
    <h2 class="text-2xl font-bold mb-3">Reserve Room</h2>
    <ReservationForm v-if="room" :room="room" @reserved="saveReservation" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ReservationForm from '../components/ReservationForm.vue'

const route = useRoute()
const router = useRouter()
const room = ref(null)

onMounted(() => {
  const rooms = JSON.parse(localStorage.getItem('rooms')) || []
  room.value = rooms.find((r) => r.id == route.params.id)
})

function saveReservation(data) {
  alert(`Reservation confirmed for ${data.name} (${room.value.name})`)
  router.push('/')
}
</script>
