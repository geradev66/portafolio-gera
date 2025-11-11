<script setup>
import { ref, onMounted } from 'vue';
import { collection, getDocs } from 'firebase/firestore';
import { useRouter } from 'vue-router';
import FormProjects from '../components/FormProjects.vue';
import TableProjects from '../components/TableProjects.vue';
import { db, agregarProyecto, editarProyecto, eliminarProyecto, cerrarSesion, auth } from './../firebase';
import { useToast } from 'vue-toastification';

const proyectos = ref([]);
const project = ref({
  title: '',
  description: '',
  url: '',
  image: '',
});
const modoEdicion = ref(false);
const editId = ref(null);
const snackbar = ref(false);
const snackbarText = ref('');
const router = useRouter();
const toast = useToast();
const usuario = ref(null);

const cargarProyectos = async () => {
  const querySnapshot = await getDocs(collection(db, 'portafolio'));
  proyectos.value = querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};

const guardarProyecto = async (projectData) => {
  if (!projectData.title || !projectData.description || !projectData.url || !projectData.image) {
    snackbarText.value = 'Por favor, completa todos los campos';
    snackbar.value = true;
    return;
  }

  try {
    if (modoEdicion.value) {
      console.log('Actualizando proyecto con ID:', editId.value, 'Datos:', projectData);
      await editarProyecto(editId.value, projectData);
      await cargarProyectos();
      modoEdicion.value = false;
      editId.value = null;
      snackbarText.value = 'Proyecto actualizado con éxito';
    } else {
      console.log('Agregando nuevo proyecto:', projectData);
      const docRef = await agregarProyecto(projectData);
      proyectos.value.push({ id: docRef.id, ...projectData });
      snackbarText.value = 'Proyecto agregado con éxito';
    }
    snackbar.value = true;
    project.value = { title: '', description: '', url: '', image: '' };
  } catch (error) {
    console.error('Error al guardar el proyecto:', error);
    snackbarText.value = `Error al guardar el proyecto: ${error.message}`;
    snackbar.value = true;
  }
};

const abrirEdicion = (proyecto) => {
  project.value = { ...proyecto };
  modoEdicion.value = true;
  editId.value = proyecto.id;
};

const handleEliminar = async (id) => {
  try {
    await eliminarProyecto(id);
    proyectos.value = proyectos.value.filter(proyecto => proyecto.id !== id);
    snackbarText.value = 'Proyecto eliminado con éxito';
    snackbar.value = true;
  } catch (error) {
    console.error('Error al eliminar el proyecto:', error);
    snackbarText.value = `Error al eliminar el proyecto: ${error.message}`;
    snackbar.value = true;
  }
};

const handleLogout = async () => {
  try {
    await cerrarSesion();
    toast.success('Sesión cerrada correctamente');
    router.push('/login');
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    toast.error('Error al cerrar sesión');
  }
};

onMounted(() => {
  usuario.value = auth.currentUser;
  console.log('Usuario autenticado:', usuario.value);
  cargarProyectos();
});
</script>

<template>
  <v-container>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Panel de Administración</h2>
      <div>
        <span class="me-3" v-if="usuario">{{ usuario.email }}</span>
        <button class="btn btn-outline-danger" @click="handleLogout">
          <i class="mdi mdi-logout me-1"></i> Cerrar sesión
        </button>
      </div>
    </div>
    
    <FormProjects
      :proyecto="project"
      :modoEdicion="modoEdicion"
      @agregar-proyecto="guardarProyecto"
    />
    <TableProjects
      :proyectos="proyectos"
      @editar-proyecto="abrirEdicion"
      @eliminar-proyecto="handleEliminar"
    />
    <v-snackbar v-model="snackbar" :timeout="3000">
      {{ snackbarText }}
      <template v-slot:actions>
        <v-btn color="primary" @click="snackbar = false">Cerrar</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>