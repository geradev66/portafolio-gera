import {createRouter, createWebHistory} from 'vue-router'
import { auth, obtenerUsuarioActual } from '../firebase'

import Home from './../views/Home.vue'
import About from './../views/About.vue'
import Education from './../views/Education.vue'
import Experience from './../views/Experience.vue'
import Portafolio from './../views/Portafolio.vue'
import Admin from './../views/Admin.vue'
import Login from './../views/Login.vue'
import Register from './../views/Register.vue'


const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/about',
        name: 'About',
        component: About
    },
    {
        path: '/educacion',
        name: 'Educacion',
        component: Education
    },
    {
        path: '/experiencia',
        name: 'Experiencia',
        component: Experience
    },
    {
        path: '/portafolio',
        name: 'Portafolio',
        component: Portafolio
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { requiresAuth: true }
  },
    {
        path: '/admin',
        name: 'Admin',
        component: Admin,
        meta: { requiresAuth: true }
    },

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Protección de rutas
router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  
  if (requiresAuth) {
    const currentUser = await obtenerUsuarioActual();
    
    if (!currentUser) {
      // Si no hay usuario autenticado, redirigir al login
      next({ name: 'Login' });
    } else {
      // Si hay usuario autenticado, permitir acceso
      next();
    }
  } else {
    // Si la ruta no requiere autenticación, permitir acceso
    next();
  }
});

export default router
