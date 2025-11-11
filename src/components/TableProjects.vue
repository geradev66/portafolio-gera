<script setup>
import { ref } from 'vue';

const props = defineProps({
  proyectos: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['editar-proyecto', 'eliminar-proyecto']);

const headers = ref([
  { title: 'Título', key: 'title' },
  { title: 'Descripción', key: 'description' },
  { title: 'URL de proyecto', key: 'url' },
  { title: 'Imagen', key: 'image' },
  { title: 'Acciones', key: 'acciones' },
]);
</script>

<template>
  <v-data-table-server :headers="headers" :items="props.proyectos" class="mt-5">
    <!-- Slot para renderizar la imagen -->
    <template #item.image="{ item }">
      <img
        :src="item.image"
        alt="Imagen del proyecto"
        style="max-width: 100px; max-height: 100px; object-fit: cover;"
      />
    </template>
    <!-- Slot para las acciones -->
    <template #item.acciones="{ item }">
      <v-btn color="primary" small @click="emit('editar-proyecto', item)" class="mr-2">Editar</v-btn>
      <v-btn color="error" small @click="emit('eliminar-proyecto', item.id)">Eliminar</v-btn>
    </template>
  </v-data-table-server>
</template>