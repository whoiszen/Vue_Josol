<template>
  <div>
    <!-- Simple Navigation Bar -->
    <nav class="bg-blue-600 text-white p-3 flex justify-between">
      <h1 class="font-bold text-lg">StayMate</h1>
      <div class="space-x-4">
        <router-link to="/" class="hover:underline">Home</router-link>
        <router-link to="/admin" class="hover:underline">Admin</router-link>
      </div>
    </nav>

    <!-- Route Content -->
    <div class="p-4">
      <router-view />
    </div>
  </div>
</template>
