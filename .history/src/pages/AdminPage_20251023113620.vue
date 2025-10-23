<template>
  <div class="p-4">
    <h2 class="text-2xl font-bold mb-4">Josol the Landlord Page</h2>

    <form @submit.prevent="saveRoom" class="space-y-2 border p-4 mb-6 rounded">
      <input v-model="form.name" placeholder="Room Name" class="border p-2 w-full" required />
      <input
        v-model.number="form.price"
        placeholder="Price"
        type="number"
        class="border p-2 w-full"
        required
      />
      <input
        v-model.number="form.capacity"
        placeholder="Capacity"
        type="number"
        class="border p-2 w-full"
        required
      />
      <select v-model="form.status" class="border p-2 w-full">
        <option value="available">Available</option>
        <option value="occupied">Occupied</option>
      </select>
      <button class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
        {{ editIndex === -1 ? 'Add Room' : 'Update Room' }}
      </button>
    </form>

    <table class="w-full border">
      <thead>
        <tr class="bg-gray-200">
          <th class="p-2">Room Name</th>
          <th class="p-2">Price</th>
          <th class="p-2">Capacity</th>
          <th class="p-2">Status</th>
          <th class="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(room, index) in rooms" :key="room.id">
          <td class="p-2">{{ room.name }}</td>
          <td class="p-2">₱{{ room.price }}</td>
          <td class="p-2">{{ room.capacity }}</td>
          <td class="p-2">{{ room.status }}</td>
          <td class="p-2 space-x-2">
            <button @click="editRoom(index)" class="bg-yellow-400 px-2 py-1 rounded">Edit</button>
            <button @click="deleteRoom(index)" class="bg-red-500 text-white px-2 py-1 rounded">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      rooms: [],
      form: { id: null, name: '', price: '', capacity: '', status: 'available' },
      editIndex: -1,
    }
  },
  created() {
    this.loadRooms()
  },
  methods: {
    loadRooms() {
      this.rooms = JSON.parse(localStorage.getItem('rooms')) || []
    },
    saveRoom() {
      if (this.editIndex === -1) {
        this.form.id = Date.now()
        this.rooms.push({ ...this.form })
      } else {
        this.rooms[this.editIndex] = { ...this.form }
        this.editIndex = -1
      }
      this.saveToLocalStorage()
      this.resetForm()
    },
    editRoom(index) {
      this.form = { ...this.rooms[index] }
      this.editIndex = index
    },
    deleteRoom(index) {
      if (confirm('Delete this room?')) {
        this.rooms.splice(index, 1)
        this.saveToLocalStorage()
      }
    },
    saveToLocalStorage() {
      localStorage.setItem('rooms', JSON.stringify(this.rooms))
    },
    resetForm() {
      this.form = { id: null, name: '', price: '', capacity: '', status: 'available' }
    },
  },
}
</script>
