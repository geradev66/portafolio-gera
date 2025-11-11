<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { registrarUsuario } from '../firebase';
import { useToast } from 'vue-toastification';

const router = useRouter();
const toast = useToast();

const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const loading = ref(false);

const passwordsMatch = computed(() => {
  return password.value === confirmPassword.value;
});

const registerUser = async () => {
  if (!email.value || !password.value || !confirmPassword.value) {
    toast.error('Por favor, completa todos los campos');
    return;
  }

  if (!passwordsMatch.value) {
    toast.error('Las contraseñas no coinciden');
    return;
  }

  loading.value = true;
  try {
    await registrarUsuario(email.value, password.value);
    toast.success('Registro exitoso');
    router.push('/login');
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    toast.error(error.message || 'Error al registrar usuario');
  } finally {
    loading.value = false;
  }
};
</script>

<template>
    <div class="container login-register">
<div class="card text-center p-4 shadow" style="width: 30rem; ">
  <h2>Register</h2>
  <div class="card-body">
    <v-text-field label="Correo" variant="outlined" type="email" v-model="email"></v-text-field>
    <v-text-field label="Contraseña" variant="outlined" type="password" v-model="password"></v-text-field>
    <v-text-field 
      label="Confirmar contraseña" 
      variant="outlined" 
      type="password" 
      v-model="confirmPassword"
      :error-messages="!passwordsMatch && confirmPassword ? 'Las contraseñas no coinciden' : ''"
    ></v-text-field>
    <button class="btn btn-primary" @click="registerUser" :disabled="loading">
      <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
      {{ loading ? 'Registrando...' : 'Registrarme' }}
    </button>
    <p class="mt-4">¿Ya tienes una cuenta? <router-link to="/login">Inicia sesión</router-link></p>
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
