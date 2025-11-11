<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { iniciarSesion } from '../firebase';
import { useToast } from 'vue-toastification';

const router = useRouter();
const toast = useToast();

const email = ref('');
const password = ref('');
const loading = ref(false);

const loginUser = async () => {
  if (!email.value || !password.value) {
    toast.error('Por favor, completa todos los campos');
    return;
  }

  loading.value = true;
  try {
    await iniciarSesion(email.value, password.value);
    toast.success('Inicio de sesión exitoso');
    router.push('/admin');
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    toast.error(error.message || 'Error al iniciar sesión');
  } finally {
    loading.value = false;
  }
};
</script>

<template>
<div class="container login-register">
  <div class="card text-center p-4 shadow" style="width: 30rem;">
    <h2>Login</h2>
    <div class="card-body">
      <v-text-field label="Correo" variant="outlined" type="email" v-model="email"></v-text-field>
      <v-text-field label="Contraseña" variant="outlined" type="password" v-model="password"></v-text-field>
      <button class="btn btn-primary" @click="loginUser" :disabled="loading">
        <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        {{ loading ? 'Iniciando sesión...' : 'Iniciar sesión' }}
      </button>
      <p class="mt-4">
        ¿No tienes una cuenta? <router-link to="/register">Registrarse</router-link>
      </p>
    </div>
  </div>
</div>
</template>

<style lang="css" scoped>
.login-register{
    
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}
    
</style>
