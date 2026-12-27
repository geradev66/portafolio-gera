<script  setup>
import htmlIcon from '../assets/tech/html.svg'
import cssIcon from '../assets/tech/css3.svg'
import jsIcon from '../assets/tech/javascript.svg'
import figmaIcon from '../assets/tech/figma.svg'
import wordpressIcon from '../assets/tech/wordpress.svg'
import reactIcon from '../assets/tech/react_logo.png'
import pythonIcon from '../assets/tech/python-svgrepo-com.svg'
import expressIcon from '../assets/tech/express.png'
import tailwindIcon from '../assets/tech/tailwind.png'
import Colaborar from '../components/Colaborar.vue';
import { ref } from 'vue';

const items = ref([{
    name: 'HTML',
    icon: htmlIcon,
    text: 'HTML me permite estructurar páginas web de manera lógica y accesible, creando la base de contenido para todos mis proyectos.'},
    {
    name: 'CSS',
    icon: cssIcon,
    text: 'CSS lo uso para estilizar y diseñar sitios web responsivos, aplicando layouts, colores y tipografías que mejoran la experiencia visual.'
    },
    {
    name: 'JavaScript',
    icon: jsIcon,
    text: 'JavaScript añade interactividad a mis sitios, permitiendo funciones dinámicas como animaciones y formularios que mejoran la usabilidad.'
    },
    {
        name: 'Figma',
        icon: figmaIcon,
        text: 'Uso Figma para diseñar interfaces y prototipos interactivos, colaborando en tiempo real para optimizar la experiencia del usuario en proyectos web.'
    },
    {
        name: 'Wordpress',
        icon: wordpressIcon,
        text: 'Desarrollo sitios autoadministrables con WordPress, utilizando divi o elementor conforme lo que pida el cliente.'
    },
    {
        name: 'React',
        icon: reactIcon,
        text: 'Desarrollo aplicaciones web modernas y dinámicas con React, aprovechando su arquitectura de componentes para crear interfaces de usuario reactivas y escalables.'
    },
    {
        name: 'Python',
        icon: pythonIcon,
        text: 'Desarrollo aplicaciones web modernas y dinámicas con Python, aprovechando su arquitectura de componentes para crear interfaces de usuario reactivas y escalables.'
    },
    {
        name: 'Express',
        icon: expressIcon,
        text: 'Desarrollo aplicaciones web modernas y dinámicas con Express, aprovechando su arquitectura de componentes para crear interfaces de usuario reactivas y escalables.'
    },
    {
        name: 'Tailwind',
        icon: tailwindIcon,
        text: 'Desarrollo aplicaciones web modernas y dinámicas con tailwind, aprovechando su arquitectura de componentes para crear interfaces de usuario reactivas y escalables.'
    }

]);

</script>

<template>
    <section class="container">
            <div class="row">
                <div class="col-md-12 mt-4">
                    <article class="presentacion">
                        <h2>Sobre mí🧐</h2>
                        <p>Aquí conoceras un poco de mi y como emprendí este gran viaje hacia el desarrollo web
                        </p>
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

                    <p>Me llamo Gerardo Meléndez Ponce, nací en Tampico, Tamaulipas, México. Soy diseñador gráfico 
                        egresado de la Universidad del Noreste (UNE) y cuento con un diplomado en gestor web de contenidos. 
                        Mi primer contacto con el desarrollo web fue en la preparatoria, luego lo retomé en la universidad como materia y, 
                        años después de egresar, volví a enfocarme en esta área en el año 2016. Me capacité y conseguí mi primer trabajo formal como 
                        desarrollador frontend en 2017. Desde entonces, me he estado actualizando constantemente como desarrollador frontend.
                    </p>
                </div>
            </div>
        </section>


        <section class="habilidades mt-5">
            <div class="row mt-5">
                <h2 class="text-center">Habilidades</h2>
                    
                <div v-for="item in items" :key="item.id" class="col-12 col-md-4 mt-5 d-flex justify-content-center">
                    <div class="card shadow mb-3" style="width: 18rem;">
                        <div class="card-body text-center">
                            <img :src="item.icon" width="100" alt="">
                            <h5 class="card-title mt-4">{{ item.name }}</h5>
                            <hr>
                            <p class="card-text">{{ item.text }}</p>
                        </div>
                    </div>
                </div>
        
                </div> 
                 
        </section>

        <Colaborar/>

</template>

<style lang="postcss" scoped>
    
</style>
