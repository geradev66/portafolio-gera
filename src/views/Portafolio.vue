<script setup>
import { ref, onMounted } from 'vue';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './../firebase';
import 'bootstrap-icons/font/bootstrap-icons.css';

const proyectos = ref([]);
const cargando = ref(true);

const cargarProyectos = async () => {
  cargando.value = true;
  try {
    const querySnapshot = await getDocs(collection(db, 'portafolio'));
    proyectos.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error('Error al cargar proyectos:', error);
  } finally {
    cargando.value = false;
  }
};

onMounted(() => {
  cargarProyectos();
});
</script>

<template>
        <main class="container">
        <!--hero section-->


        <!--bienvenida-->
        <section class="container">
            <div class="row">
                <div class="col-md-12 mt-4">
                    <article class="presentacion">
                        <h2>Portafolio😃</h2>
                        <p>Estos son algunos proyectos que e hecho en estos ultimos años</p>
                    </article>
                </div>
            </div>
        </section>

        <div v-if="cargando" class="row justify-content-center my-5">
          <div class="col-md-6 text-center">
            <div class="d-flex justify-content-center">
              <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Cargando proyectos...</span>
              </div>
            </div>
            <p class="mt-3">Cargando proyectos...</p>
          </div>
        </div>

        <div v-else-if="proyectos.length === 0" class="row justify-content-center my-5">
          <div class="col-md-6 text-center">
            <div class="alert alert-info">
              <i class="bi bi-info-circle me-2"></i>
              No hay proyectos disponibles en este momento.
            </div>
          </div>
        </div>

        <div v-else class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="proyecto in proyectos" :key="proyecto.id" class="col">
            <div class="card text-center h-100">
              <img :src="proyecto.image" class="card-img-top" alt="Imagen del proyecto">
              <div class="card-body">
                <h5 class="card-title">{{ proyecto.title }}</h5>
                <p class="card-text">{{ proyecto.description }}</p>
              </div>
              <div class="card-footer bg-transparent border-top-0 text-center">
                <a :href="proyecto.url" target="_blank" class="btn btn-primary">
                  <i class="bi bi-link-45deg me-1"></i> Visitar sitio
                </a>
              </div>
            </div>
          </div>
        </div>
          
        
          
      
        
          
          
          
    </main>
</template>

<style lang="postcss" scoped>
.card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin: 0 auto;
  height: 100%;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.card-img-top {
  height: 200px;
  object-fit: cover;
}

.card-body {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.btn-primary {
  margin-top: auto;
}
</style>
