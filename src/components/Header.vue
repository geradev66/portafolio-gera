<script setup>
import { ref, onMounted } from 'vue';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const usuario = ref(null);

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    usuario.value = user;
  });
});
</script>

<template>
<nav class="navbar navbar-expand-lg bg-dark border-bottom border-body " data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand logo" href="#"><img src="/img/logo_white.png" alt=""></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item"><router-link to="/" class="nav-link">Inicio</router-link></li>
        <li class="nav-item"><router-link to="/about" class="nav-link">Sobre mi</router-link></li>
        <li class="nav-item"><router-link to="/educacion" class="nav-link">Educación</router-link></li>
        <li class="nav-item"><router-link to="/experiencia" class="nav-link">Experiencia</router-link></li>
        <li class="nav-item"><router-link to="/portafolio" class="nav-link">Portafolio</router-link></li>
        <li v-if="usuario" class="nav-item"><router-link to="/admin" class="nav-link">Admin</router-link></li>
        <!-- <li v-if="!usuario" class="nav-item"><router-link to="/login" class="nav-link">Login</router-link></li> -->
      </ul>
    </div>
  </div>
</nav>
<div class="container mt-4">
  <router-view />
</div>
</template>
