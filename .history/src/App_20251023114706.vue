<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container-fluid">
      <!-- Brand / Logo -->
      <a class="navbar-brand d-flex align-items-center" href="#">
        <!-- You can replace this with an <img> for a logo -->
        <i class="bi bi-lightning-charge-fill me-2"> Sleep Innside </i>
      </a>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="hover:underline">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin" class="hover:underline">Admin</router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <div class="p-4">
    <router-view />
  </div>
</template>
