<script setup>
import { ref } from 'vue';
const isEnrolled = ref(false);
const rating = ref(4.5);
</script>

<template>
    <v-container class="fill-height justify-center">
        <v-row justify="center">
            <v-col cols="12" sm="10" md="9" lg="8" xl="7">
                <v-card class="mx-auto rounded-xl" elevation="8">
                    <v-img
            height="140"
            src="https://picsum.photos/500/300?random=1"
            cover
            class="align-end text-white"
          >
          <v-chip
         size="small"
         color="grey-darken-1"
         variant="flat"
         class="text-white font-weight-medium position-absolute ma-2"
         style="top: 0; left: 0; z-index: 1;"
             >
             Intermedio
          </v-chip>
          <v-card-tittle class="text-h5 font-weight-bold pb-2 pl-4" style="text-shadow: 0 2px 4px rgba(0,0,0,0.5);">
            Programación
          </v-card-tittle>
          </v-img>

          <div class="d-flex justify-center mt-n8">
            <v-avatar size="80" color="surface" class="elevation-4">
              <v-img src="" alt="Gustavo Melgoza" />
            </v-avatar>
          </div>

          <v-card-text class="text-center pt-2 px-6">
          <h3 class="text-h6 font-weight-bold mb-1">Gustavo Melgoza</h3>
          <p class="text-subtitle-2 text-medium-emphasis mb-2">
            Master en Vue 3 y Firebase: Crea Aplicaciones Web Escalables
          </p>
          <p class="text-caption text-medium-emphasis mb-3">
            (45 horas | 6 módulos | 52 lecciones)
          </p>
             <div class="d-flex justify-center align-center mb-4"> 
            <v-rating
                v-model="rating"
                color="amber"
                density="compact"
                half-increments
                size="small"
                class="my-2"
              ></v-rating>
              <span class="text-subtitle-2 text-medium-emphasis ml-2">{{ rating }}</span>
            </div>
            <div class="d-flex justify-center">
             <v-chip-group multiple column>
                <v-chip size="small" color="success" variant="tonal">Vue 3</v-chip>
                <v-chip size="small" color="info" variant="tonal">Vuetify</v-chip>
                <v-chip size="small" color="warning" variant="tonal">Firebase</v-chip>
                 <v-chip size="small" color="secondary" variant="tonal">JavaScript</v-chip>
                </v-chip-group>
              </div>
              </v-card-text>

          
          <v-card-actions class="px-6 pb-6 pt-2">
            <div class="d-flex flex-column w-100 ga-2">
            <v-btn
              block
              size="large"
              :color="isEnrolled ? 'success' : 'primary'"
              :variant="isEnrolled ? 'tonal' : 'flat'"
              @click="isEnrolled = !isEnrolled"
              class="text-one"
            >
              {{ isEnrolled ? 'Inscrito' : 'Inscribirse $99' }}
            </v-btn>
          </div>
        </v-card-actions>
        <v-cards-actions class="px-1 pb-1 pt-1">
          <div align="center" class="mt-2">
            <v-btn size="small">
              Ver detalles
            </v-btn>
          </div>
        </v-cards-actions>
      </v-card>
    </v-col>
  </v-row>
</v-container>
</template>

<style scoped>
.border-top {
  border-top: 1px solid rgba(0, 0, 0, 0.08) !important;
}
.border-bottom {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08) !important;
}
.border-end {
  border-right: 1px solid rgba(0, 0, 0, 0.08) !important;
}
</style>