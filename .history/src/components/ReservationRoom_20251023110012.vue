<template>
  <div>
    <h2 class="text-2xl font-bold mb-4">Available Rooms</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <RoomCard v-for="room in rooms" :key="room.id" :room="room" @reserve-room="goToReserve" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import RoomCard from '../components/RoomCard.vue'
import { useRouter } from 'vue-router'

const rooms = ref([])
const router = useRouter()

onMounted(() => {
  const savedRooms = JSON.parse(localStorage.getItem('rooms')) || []
  rooms.value = savedRooms
})

function goToReserve(room) {
  router.push(`/reserve/${room.id}`)
}
</script>
