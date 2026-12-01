<script setup>
import navBar from './components/navBar.vue'
</script>

<template>
  <v-app>
    <navBar />
    <v-main>
      <RouterView />
    </v-main>
  </v-app>
</template>

<style scoped></style>
