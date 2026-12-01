<script setup>
import {ref} from 'vue'
//estado del formulario
/*
const name = ref('')
const age = ref (18)
const agreetarms = ref(false)
const country = ref ('MX')
const photo = ref (null)
const birthdate = ref(new Date().toISOString().substr(0,10))
*/
    const formData=ref({
        name:"",
        age: "",
        agreeterms: false,
        country:"",
        birdate:""
    })
</script>

<template>
     <div class="formulario-contenedor">   
        <form> 
            <input type="text" placeholder="Nombre completo" v-model="formData.name"></input>
            <input type="number" placeholder="Edad" v-model="formData.age"></input>
            <input type="checkbox" placeholder="aceptas terminos" v-model="agreeterms"></input>
            <input type="text" placeholder="Ciudad" v-model="formData.country"></input>
            <input type="date" placeholder="Cumpleaños" v-model="formData.birdate"></input>
        </form>
    </div>

    <div>
        <p>{{formData.name}}</p>
        <p>{{formData.age}}</p>
        <p>{{formData.agreeterms}}</p>
        <p>{{formData.country}}</p>
        <p>{{formData.birdate}}</p>
    </div>

</template>

<style scoped>
div{
    margin-top:1rem;
    padding: 1rem;
    border:1px solid rgb(var(--v-theme-primary));
    border-radius:8px;
    width: 200px;
  }
</style>