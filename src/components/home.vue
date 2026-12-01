<script setup>
import {ref} from 'vue';
const message = "Hello from the home component";
const name = "Ernesto Belmonte";
const servidor = ref({
  name : 'Ernesto Belmonte',
  control : '24640242',
  carrera : 'Ing TICS',
  estado : 'inscrito', //'inscrito','baja_temporal','especial'
  ultimaConsulta : new Date('2026-08-24T13:35:00'),
  imagen: '/images/emma.jpeg'
})
const materias = ref([
  {
    id : 1,
    nombre : 'Bases de datos distribuidas : ',
    calificaccion : 89,
  },
  {
    id : 2,
    nombre : 'Redes de computadoras : ',
    calificaccion : 90,
  },
  {
    id : 3,
    nombre : 'Tecnologias inalambricas : ',
    calificaccion : 85,
  },
  {
    id : 4,
    nombre : 'Administracion de proyectos : ',
    calificaccion : 95,
  },
  {
    id : 5,
    nombre : 'Telecomunicaciones : ',
    calificaccion : 75,
  },
  {
    id : 6,
    nombre : 'Arquitectura de computadoras : ',
    calificaccion : 80,
  },
  {
    id : 7,
    nombre : 'Programacion web : ',
    calificaccion : 83,
  }
])
</script>

<template>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">

  <h1>{{message}}</h1>
  <h3>{{name}}</h3>

  <div class = "principal">
  <div class = "card">
    <h3>Servidor: {{ servidor.name.toUpperCase() }}</h3>
    <p>
    Estado actual:
    {{
      servidor.estado==='inscrito'
      ? '🟢 Inscrito'
      : servidor.estado=== 'baja_temporal'
        ? '🟡 Baja temporal'
        : '🔴 Especial'
    }}
    </p>

    <div>
      <p v-if="estado === 'Inscrito'">🟢 Inscrito</p>
      <p v-else-if="estado === 'Baja temporal'">🟡 Baja temporal</p>
      <p v-else"></p>
    </div>

    <h4>Ultima consulta: {{ servidor.ultimaConsulta.toLocaleDateString() }}</h4>
    <h3>Carrera: {{ servidor.carrera }}</h3>
    <h3>Num. Control: {{ servidor.control }} </h3>
    <img :src="servidor.imagen" width="220" height="280" />
  </div>

  <div class="materia-list">
  <ul>
  <li v-for="materia in materias" :key = "materia.id">
  <span> {{materia.nombre}}</span>
  <span> {{materia.calificaccion}}</span>
  </li>
  </ul>
  </div>
  </div>

</template>

<style scoped>
.principal{
  display: flex;
  width:  100%;
  gap: 1rem;
}
</style>

<style scoped>
.server-card{
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid rgb(var(--v-theme-primary));
  border-radius: 8px;
}
</style>

<style scoped>
.materia-list{
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid rgb(var(--v-theme-primary));
  border-radius: 8px;
}
</style>
