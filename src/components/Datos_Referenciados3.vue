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

<template>
  <!-- Se conecta el evento submit con la función handleSubmit -->
  <form @submit.prevent="handleSubmit">
    <!-- Texto simple -->
    <label>Nombre:</label>
    <input type="text" v-model="nombre" placeholder="Tu nombre" required />

    <!-- Número (v-model.number convierte el string a número automáticamente) -->
    <label>Edad:</label>
    <input type="number" v-model.number="edad" />

    <!-- Área de texto (textarea) -->
    <label>Biografía:</label>
    <textarea v-model="biografia" placeholder="Cuéntanos sobre ti..."></textarea>

    <!-- Checkbox (booleano) -->
    <label>
      <input type="checkbox" v-model="aceptaTerminos" />
      Acepto los términos y condiciones
    </label>

    <!-- Radio buttons -->
    <div>
      <label><input type="radio" value="femenino" v-model="genero" /> Femenino</label>
      <label><input type="radio" value="masculino" v-model="genero" /> Masculino</label>
      <label><input type="radio" value="otro" v-model="genero" /> Otro</label>
    </div>

    <!-- Select / Desplegable -->
    <label>País:</label>
    <select v-model="pais">
      <option value="US">Estados Unidos</option>
      <option value="GT">Guatemala</option>
      <option value="MX">México</option>
    </select>

    <!-- Fecha de Nacimiento -->
    <label>Fecha de Nacimiento:</label>
    <input type="date" v-model="fechaNacimiento" />

    <!-- Archivo/Foto -->
    <label>Foto de perfil:</label>
    <input type="file" accept="image/*" @change="manejarArchivo" />

    <!-- Botón para detonar el submit -->
    <button type="submit">Enviar Registro</button>
  </form>
</template>
Mostrar texto citado