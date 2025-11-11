// src/plugins/vuetify.js
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

// ➡️ Importa los componentes específicos que estás usando
import {
  VBtn,
  VCard,
  VCardTitle,
  VCardText,
  VContainer,
  VTextField,
  VTextarea,
  VDataTableServer,
} from 'vuetify/components'

export default createVuetify({
  // ➡️ Agrega los componentes al objeto de configuración
  components: {
    VBtn,
    VCard,
    VCardTitle,
    VCardText,
    VContainer,
    VTextField,
    VTextarea,
    VDataTableServer,
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
})