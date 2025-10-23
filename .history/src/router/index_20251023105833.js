import { createRouter, createWebHistory } from 'vue-router'
import RoomList from '../pages/RoomList.vue'
import ReservePage from '../pages/ReservePage.vue'
import AdminPage from '../pages/AdminPage.vue'

const routes = [
  { path: '/', component: RoomList },
  { path: '/reserve/:id', component: ReservePage },
  { path: '/admin', component: AdminPage },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
