<script setup>
import { ref } from 'vue';
const isFavorite = ref(false);
const isAddedToCart = ref(false);
</script>


<template>
  <v-container class="fill-height justify-center">
    <v-row justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="mx-auto rounded-xl" elevation="8">
          <v-img
            height="200"
            src="https://i5.walmartimages.com/seo/Samsung-Galaxy-Tab-A9-Plus-5G-Wifi-Cellular-11-inch-Wifi-Cellular-Tablet-64-GB-4GB-RAM-2024-Brand-New_6b847829-271e-40c7-859d-f9786e125262.ca978a02fcb8c802f71af6ae98ab9361.jpeg
"
            cover
            class="align-start text-white"
          >
            
            <div class="d-flex justify-end pa-2">
              <v-btn
                icon
                size="small"
                color="surface"
                class="elevation-2"
                @click="isFavorite = !isFavorite"
              >
                <v-icon :color="isFavorite ? 'red' : 'grey'">
                  {{ isFavorite ? 'mdi-heart' : 'mdi-heart-outline' }}
                </v-icon>
              </v-btn>
            </div>
          </v-img>


          
          <v-card-text class="pt-4">
            
            <div class="d-flex justify-space-between align-center mb-1">
              <span class="text-caption text-uppercase font-weight-bold text-primary">
                Samsung
              </span>
              <v-chip size="x-small" color="secondary" variant="tonal">
                Electrónica
              </v-chip>
            </div>


            <h3 class="text-h6 font-weight-bold mb-1">
              Tableta Samsung Galaxy Tab A9+
            </h3>


            <!-- Valoración en estrellas -->
            <div class="d-flex align-center ga-1 mb-3">
              <v-icon color="amber" size="small">mdi-star</v-icon>
              <v-icon color="amber" size="small">mdi-star</v-icon>
              <v-icon color="amber" size="small">mdi-star</v-icon>
              <v-icon color="amber" size="small">mdi-star</v-icon>
              <v-icon color="amber" size="small">mdi-star-half-full</v-icon>
              <span class="text-caption text-medium-emphasis ml-1">(4.5)</span>
            </div>


            <div class="d-flex ga-1 mb-4">
              <v-chip size="small" color="primary" variant="tonal">512 GB almacenamiento</v-chip>
              <v-chip size="small" color="success" variant="tonal">8 GB RAM</v-chip>
              <v-chip size="small" color="info" variant="tonal">10.4” Pantalla</v-chip>
            </div>
        
            <div class="my-2 border-top border-bottom py-2 d-flex align-center justify-space-between">
              <div>
                <div class="text-caption text-decoration-line-through text-medium-emphasis">
                  $8999.99
                </div>
                <div class="text-h6 font-weight-bold text-success">
                  $8299.99
                </div>
              </div>
              <v-chip size="x-small" color="error" variant="flat">
                Ahorras $700
              </v-chip>
            </div>
          </v-card-text>
          
          <v-card-actions class="px-4 pb-4">
            <v-btn
              block
              size="large"
              :color="isAddedToCart ? 'success' : 'primary'"
              :variant="isAddedToCart ? 'outlined' : 'flat'"
              :prepend-icon="isAddedToCart ? 'mdi-check' : 'mdi-cart-plus'"
              @click="isAddedToCart = !isAddedToCart"
            >
              {{ isAddedToCart ? 'Agregado al Carrito' : 'Agregar al Carrito' }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
