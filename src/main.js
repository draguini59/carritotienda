import { createApp } from 'vue'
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
})


//Montar la aplicación con Vuetify
const app = createApp(App)
app.use(router)
app.use(vuetify)

app.mount('#app')