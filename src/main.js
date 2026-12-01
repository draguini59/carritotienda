import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './routes/index.js'

//Importar estilos globales
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'


//crear instancia de Vuetify
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#E5D5BC',
          'on-primary': '#3E3022',
          secondary: '#D4BE9F',
          'on-secondary': '#3E3022',
          accent: '#BFA580',
          'on-accent': '#3E3022',
          background: '#967859',
          'on-background': '#E5D5BC',
          surface: '#EDE2D0',
          'on-surface': '#3E3022',
          'surface-variant': '#D9C8AE',
          success: '#72593E',
          'on-success': '#EDE2D0',
          warning: '#C7B08E',
          'on-warning': '#3E3022',
          error: '#A65E52',
          info: '#B6A183',
          'on-info': '#3E3022',
        },
      },
    },
  },
})


//Montar la aplicación con Vuetify
const pinia = createPinia()
const app = createApp(App)

app.use(pinia) // Primero usamos pinia para que esté disponible en toda la aplicación
app.use(router) // Luego usamos router para usar los stores de pinia en las rutas
app.use(vuetify) // Finalmente usamos Vuetify para los estilos y componentes de la interfaz de usuario

app.mount('#app')
