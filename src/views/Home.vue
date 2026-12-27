<script  setup>
import htmlIcon from '../assets/tech/html.svg'
import cssIcon from '../assets/tech/css3.svg'
import jsIcon from '../assets/tech/javascript.svg'
import wordpressIcon from '../assets/tech/wordpress.svg'
import photoshopIcon from '../assets/tech/photoshop.svg'
import illustratorIcon from '../assets/tech/illustrator.svg'
import Colaborar from '../components/Colaborar.vue'
import { ref, onMounted, nextTick } from "vue"
//typed
import Typed from "typed.js"

//swipper 
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// Importa módulos desde "swiper/modules" en v10+
import { Autoplay, Navigation, Pagination } from 'swiper/modules'


// Lista de logos
const logos = [
  htmlIcon,
  cssIcon,
  jsIcon,
  wordpressIcon,
  photoshopIcon,
  illustratorIcon
]


//typed
const typedElement = ref(null)


onMounted(() => {
  // Typed.js
  new Typed(typedElement.value, {
    strings: ["Desarrollador frontend", "Diseñador gráfico"],
    typeSpeed: 50,
    backSpeed: 25,
    loop: true
  })

})



</script>

<template>
    <main class="container">
        <!--hero section-->

            <!--hero section-->
                <div class="hero-content">
                    <div class="bienvenida">
                        <h1>Hola soy <span class="nombre">Gerardo Ponce</span></h1>
                        <h2>Soy <span ref="typedElement"></span></h2>
                    </div>

                    <div class="ilustracion">
                        <img src="/img/personaje.svg" alt="Ilustración de Gerardo">
                    </div>
                </div>



        <!--bienvenida-->
        <section class="container">
            <div class="row">
                <div class="col-md-12 mt-4">
                    <article class="presentacion">
                        <h2>Bienvenido a mi portafolio 😁</h2>
                        <p>Este es mi portafolio y CV hecho con bootstrap, html, css y un poco de javascript
                            acá puedes ver mis trabajos de desarrollo web, espero que te gusten.
                        </p>
                        <router-link to="/portafolio">
                        <button type="button" class="btn btn-primary">Conocer mis trabajos</button>
                    </router-link>
                    </article>
                </div>
            </div>
        </section>

        <!--acerca de mi-->
        <section class="container acerca-de-mi mt-4 p-4 rounded-5 shadow">
            <div class="row">
                <div class="col-md-6 imagen">
                    <img src="/img/foto-perfil.jpg" class="rounded-5" alt="">
                </div>
                <div class="col-md-6 texto-sobre-mi d-flex flex-column justify-content-center mt-4">
                    <h2>Acerca de mi</h2>
                    <p>Hola! mi nombre es Gerardo Melendez Ponce (Gera para los amigos) y tengo
                        afinidad por el trabajo colaborativo, me encanta crear páginas web que inspiren
                        y participen las personas. Como diseñador considero que para obtener un gran producto
                        no nada más se necesita ser bonita la página sino también funcional con el objetivo de 
                        solucionar un problema.
                    </p>

                    <p>En mi proceso creativo hago varias investigaciones sobre tendencias de la web cada año
                        y como poder incorporarlas a mis proyectos para crear un diseño y desarrollo más actualizado.
                    </p>
                    <router-link to="/about">
                        <button type="button" class="btn btn-primary">Más acerca de mi</button>
                    </router-link>
                </div>
            </div>
        </section>

        <section class="habilidades mt-5">
            <div class="row mt-5">
                <h2 class="text-center">Habilidades</h2>
        
                <div class="col-12 col-md-4 mt-5 d-flex justify-content-center">
                    <div class="card shadow mb-3" style="width: 18rem;">
                        <div class="card-body text-center">
                            <i class="fa-solid fa-mobile"></i>
                            <h5 class="card-title mt-4">Diseño responsive</h5>
                            <hr>
                            <p class="card-text">Mi experiencia en diseño responsivo me brinda una visión clara y precisa para implementarlo de forma eficaz, adaptando sitios a cualquier dispositivo.</p>
                        </div>
                    </div>
                </div>
        
                <div class="col-12 col-md-4 mt-5 d-flex justify-content-center">
                    <div class="card shadow mb-3" style="width: 18rem;">
                        <div class="card-body text-center">
                            <i class="fa-solid fa-laptop-code"></i>
                            <h5 class="card-title mt-4">Desarrollo web</h5>
                            <hr>
                            <p class="card-text">Tengo experiencia en desarrollo web con HTML, CSS, JavaScript y WordPress, adaptando proyectos a las necesidades del cliente con soluciones flexibles y dinámicas.</p>
                        </div>
                    </div>
                </div>
        
                <div class="col-12 col-md-4 mt-5 d-flex justify-content-center">
                    <div class="card shadow mb-3" style="width: 18rem;">
                        <div class="card-body text-center">
                            <i class="fa-solid fa-brush"></i>
                            <h5 class="card-title mt-4">Diseño gráfico</h5>
                            <hr>
                            <p class="card-text">Con experiencia en diseño gráfico, puedo complementar el desarrollo web creando prototipos usando Figma, fusionando creatividad y funcionalidad en diseño web.</p>
                        </div>
                    </div>
                </div>
        
            </div>
        </section>
        

        <!--carousel-->
        <section class="software mt-5">
            <h2>Software y lenguajes</h2>

                <Swiper
                    :modules="[Autoplay, Navigation, Pagination]"
                    :slides-per-view="4"
                    :space-between="30"
                    :loop="true"
                    :autoplay="{ delay: 2000, disableOnInteraction: false }"
                    navigation
                    pagination
                    class="mySwiper"
                    >
                    <SwiperSlide v-for="(logo, index) in logos" :key="index">
                        <img :src="logo" style="max-width: 100%; height: 150px;" />
                    </SwiperSlide>
                </Swiper>
        </section>
    </main>

    <!--Colaborar-->
    <Colaborar/>

</template>

<style scoped>

    
</style>
