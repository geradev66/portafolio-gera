import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from "./router"
import Toast, { POSITION } from "vue-toastification";
import "vue-toastification/dist/index.css";
import { createPinia } from 'pinia'
const pinia = createPinia()

// Vuetify
import vuetify from './plugins/vuetify'
import '@mdi/font/css/materialdesignicons.css'

// ✅ Importar Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css"
// ✅ Importar Bootstrap JS (incluye Popper)
import "bootstrap/dist/js/bootstrap.bundle.min.js"

createApp(App).use(router).use(vuetify).use(Toast,{ position: POSITION.TOP_RIGHT, timeout: 3000,}).use(pinia).mount('#app')
