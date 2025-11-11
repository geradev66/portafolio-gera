<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  proyecto: {
    type: Object,
    required: true,
  },
  modoEdicion: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['agregar-proyecto']);

const localProject = ref({ ...props.proyecto });

// Watch for changes in the proyecto prop
watch(
  () => props.proyecto,
  (newProyecto) => {
    localProject.value = { ...newProyecto };
  },
  { deep: true }
);


watch(
  () => props.proyecto,
  (newProyecto) => {
    console.log('Proyecto actualizado en el formulario:', newProyecto);
    localProject.value = { ...newProyecto };
  },
  { deep: true }
);

const submitForm = () => {
  if (!localProject.value.title || !localProject.value.description || !localProject.value.url || !localProject.value.image) {
    alert('Por favor, completa todos los campos');
    return;
  }
  emit('agregar-proyecto', { ...localProject.value });
};
</script>

<template>
  <v-card class="pa-4">
    <form  @submit.prevent="submitForm">
      <v-text-field
        v-model="localProject.title"
        label="Título"
        required 
        variant="outlined"
      ></v-text-field>
      <v-textarea
        v-model="localProject.description"
        label="Descripción"
        required
        variant="outlined"
      ></v-textarea>
      <v-text-field
        v-model="localProject.url"
        label="URL del proyecto"
        required
        variant="outlined"
      ></v-text-field>
      <v-text-field
        v-model="localProject.image"
        label="URL de la imagen"
        required
        variant="outlined"
      ></v-text-field>
      <v-btn color="primary" type="submit">
        {{ modoEdicion ? 'Actualizar Proyecto' : 'Agregar Proyecto' }}
      </v-btn>
    </form>
  </v-card>
</template>