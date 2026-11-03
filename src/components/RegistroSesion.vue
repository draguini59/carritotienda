<script setup>
import {ref, watch, onMounted, computed} from 'vue';

//Descripcion de variables reactivas 
const username = ref ('')
const controluser = ref ('')
const email = ref ('')
const errorUsername = computed (()=>
{
    //Vamos a validar que el nombre no puede estar vacio 
    if(!username.value.trim() )
    return 'El nombre no puede estar vacio'

    if(username.value.length < 5)
    return 'Debe contener al menos 5 caracteres'

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) return 'Introduce un correo electrónico válido.'
  return ''

})
</script>

<template>
<v-container>
    <v-card-text>
        <!--
        validar el campo texto de manera nativa con vuetify
    -->
         <v-text-field 
        v-model="username" 
        label="Nombre de usuario"
        placeholder="Escribe tu nombre">
        </v-text-field>
    </v-card-text>
    <v-card-text>
        <!--
        validar el campo texto de manera nativa con vuetify
    -->
         <v-text-field 
        v-model="controluser" 
        label="Numero de control"
        placeholder="Escribe tu numero de cotrol">
        </v-text-field>
    </v-card-text>
    <v-card-text>
        <!--
        validar el campo texto de manera nativa con vuetify
    -->
         <v-text-field 
        v-model="email" 
        label="Correo electronico"
        placeholder="Escribe tu correo">
        </v-text-field>
    </v-card-text>
    
</v-container>
</template>

<style scoped>

</style>