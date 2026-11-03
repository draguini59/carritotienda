<script>
import {ref} from 'vue'
//estado del formulario
const name = ref('')
const age = ref (18)
const agreetarms = ref(false)
const country = ref ('MX')
const photo = ref (null)
const birthdate = ref(new Date().toISOString().substr(0,10))
const gender = ref('Otro')

//Procesar envio 
const handleSubmit = () => {
    //Referencias reactivas
    const datos = {
        name : name.value,
        age : age.value,
        agreetarms : agreetarms.value,
        country : country.value,
        photo : photo.value,
        birthdate : birthdate.value,
        gender : gender.value
    }
    console.log("Datos del formulario listos para enviarse", datos);
}
</script>

<template>
    <div>
        <form @submit.prevent="handleSubmit">
            <label>Nombre </label>
            <input type = "text" v-model="name" placeholder="Aqui va tu Nombre completo"/>
            <label> Edad </label>
            <input type = "number" v-model.number="age"/>
            <label>
                <input type = checkbox v-model="agreetarms" />
                Acepto terminos y condiciones
            </label>
            <div>
                <label><input type="radio" value="Femenino" v-model="gender"/> Femenino</label>
                <label><input type="radio" value="Masculino" v-model="gender"/> Masculino</label>
                <label><input type="radio" value="Otro" v-model="gender"/> Otro</label>
            </div>
            <label> Marca el País de origen: </label>
            <select v-model="country">
                <option value="MX"> México</option>
                <option value="US"> Estados Unicos</option>
                <option value="CA"> Canada</option>
            </select>
            <label>Fecha de nacimineto: </label>
            <input type="date" v-model="birthdate"/>
            <label>Foto de perfil </label>
            <input type="file" accept="image/*" @change=""/>
        </form>
    </div>
</template>

<style scoped>

</style>
<script setup>
import { ref } from 'vue'

// Estado del formulario
const nombre = ref('')
const edad = ref(25)
const biografia = ref('')
const aceptaTerminos = ref(false)
const genero = ref('otro')
const pais = ref('MX')
const fechaNacimiento = ref(new Date().toISOString().substr(0, 10)) // Formato YYYY-MM-DD
const foto = ref(null) // Para almacenar la foto subida

// 1. Manejo de la captura de archivo (Faltaba definirla)
const manejarArchivo = (event) => {
  const archivo = event.target.files[0]
  if (archivo) {
    foto.value = archivo
  }
}

// 2. Función para procesar el envío
const handleSubmit = () => {
  // Validación básica
  if (!aceptaTerminos.value) {
    alert('Debes aceptar los términos y condiciones.')
    return
  }

  const datos = {
    nombre: nombre.value,
    edad: edad.value,
    biografia: biografia.value,
    aceptaTerminos: aceptaTerminos.value,
    genero: genero.value,
    pais: pais.value,
    fechaNacimiento: fechaNacimiento.value,
    foto: foto.value
  }

  console.log('Datos del formulario listo para enviar:', datos)
}
</script>
