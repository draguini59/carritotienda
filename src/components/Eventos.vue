<script setup>
import {ref} from 'vue'

const name = ref('')
const levelE = ref()
const moodle = ref()
const asistance = ref()
const comments = ref()
const photo = ref(null)

const manejarArchivo = (event) => {
    photo.value = event.target.files[0] || null
}

const handleSubmit = () => {

const datos = {
        name : name.value,
        levelE : levelE.value,
        moodle : moodle.value,
        asistance : asistance.value,
        comments  : comments.value,
        photo : photo.value
    }
    
     console.log("Datos del formulario listos para enviarse", datos);
}
</script>

<template>
   
    <div>
         <div class = "formulario">
        <form @submit.prevent="handleSubmit">
            <label>Nombre </label>
            <input type = "text" v-model="name" placeholder="Aqui va tu Nombre Completo"/>
            <label> Nivel de experiencia </label>
            <select v-model="levelE">
                <option value="Pr"> Principiante</option>
                <option value="In"> Intermedio</option>
                <option value="Av"> Avanzado</option>
            </select>
            <label> Modulo de interés </label>
            <select v-model="moodle">
                <option value="BCK"> Backend</option>
                <option value="FE"> Front-End</option>
                <option value="DB"> Debox</option>
            </select>
            <label> Asistencia </label>
            <div>
                <label><input type="radio" value="Presencial" v-model="asistance"/> Presencial</label>
                <label><input type="radio" value="Remoto" v-model="asistance"/> Remoto</label>
                <label> Comentarios </label>
                <textarea v-model="comments" placeholder="Agrega tus comentarios"></textarea>
                <label> Comprobante de pago </label>
            <input type="file" accept="image/*" @change="manejarArchivo"/>

            <button type="submit">Enviar Registro</button>
            </div>
            </form>
            </div>
            </div>

</template>


<style>
.formulario {
    max-width: 450px;
    margin: 40px auto;
    padding: 25px;
    background: rgb(var(--v-theme-surface));
    border-radius: 14px;
    box-shadow: 0 4px 20px rgba(var(--v-theme-on-surface), 0.08);
    font-family: 'Inter', sans-serif;
}

.formulario form {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.formulario label {
    font-weight: 600;
    color: rgb(var(--v-theme-on-surface));
    margin-bottom: 4px;
}

.formulario input[type="text"],
.formulario select,
.formulario textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid rgb(var(--v-theme-surface-variant));
    border-radius: 8px;
    font-size: 15px;
    transition: all .2s ease;
}

.formulario input[type="text"]:focus,
.formulario select:focus,
.formulario textarea:focus {
    border-color: rgb(var(--v-theme-accent));
    box-shadow: 0 0 4px rgba(var(--v-theme-accent), 0.4);
    outline: none;
}

.formulario textarea {
    resize: none;
    height: 90px;
}

.radio-group {
    display: flex;
    gap: 20px;
    margin-top: 8px;
}

.radio-group label {
    font-weight: 500;
}

input[type="file"] {
    padding: 10px;
    background: rgb(var(--v-theme-background));
    border-radius: 8px;
}

button[type="submit"] {
    margin-top: 10px;
    padding: 12px;
    background: rgb(var(--v-theme-primary));
    color: rgb(var(--v-theme-on-primary));
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: .2s ease;
}

button[type="submit"]:hover {
    background: rgb(var(--v-theme-accent));
    color: rgb(var(--v-theme-on-accent));
}
</style>