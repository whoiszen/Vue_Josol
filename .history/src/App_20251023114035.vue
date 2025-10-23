<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container-fluid">
      <!-- Brand / Logo -->
      <a class="navbar-brand d-flex align-items-center" href="#">
        <!-- You can replace this with an <img> for a logo -->
        <i class="bi bi-lightning-charge-fill me-2"></i> Sleep Innside
      </a>

      <h1 class="font-bold text-lg">Sleep Innside</h1>

        <router-link to="/" class="hover:underline">Home</router-link>
        <router-link to="/admin" class="hover:underline">Admin</router-link>
      </div>
    </nav>

    <div class="p-4">
      <router-view />
    </div>
  </div>
</template>
