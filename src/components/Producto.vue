<script setup>
import { ref } from 'vue'

// --- ESTADOS REACTIVOS ---
// Controla si el producto ha sido agregado al carrito de compras
const isAddedToCart = ref(false)

// Controla si el producto está marcado como favorito
const isFavorite = ref(false)

// Valor de la calificación del producto en estrellas (soporta decimales o enteros)
const rating = ref(4.5)

// --- DATOS DEL PRODUCTO ---
const product = ref({
  name: 'Cien años de soledad',
  category: 'Novela',
  brand: 'Gabriel García Márquez',
  regularPrice: 499,
  discountPrice: 399,
  specs: ['Tapa blanda', '471 páginas', 'Realismo mágico'],
  image: 'https://covers.openlibrary.org/b/isbn/9788437604947-L.jpg'
})

// Método para alternar el estado del carrito
const toggleCart = () => {
  isAddedToCart.value = !isAddedToCart.value
}

// Método para alternar el estado de favoritos
const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}
</script>

<template>
  <!-- Contenedor principal que ocupa todo el alto y centra el contenido -->
  <v-container class="fill-height justify-center">
    <!-- Fila de la cuadrícula centrada horizontalmente -->
    <v-row justify="center">
      <!-- Columna adaptable (12 columnas en celular, 8 en tablet, 6 en laptop, 4 en monitor grande) -->
      <v-col cols="12" sm="8" md="6" lg="4">
        
        <!-- Tarjeta principal de producto con bordes muy redondeados y sombra de nivel 8 -->
        <v-card class="mx-auto rounded-xl" elevation="8">
          
          <!-- Imagen del Producto de 200px de alto, ajustada para cubrir el espacio -->
          <v-img
            height="200"
            :src="product.image"
            cover
            class="align-top text-right pa-2"
          >
            <!-- Botón flotante para marcar como favorito sobre la imagen -->
            <v-btn
              icon
              size="small"
              :color="isFavorite ? 'accent' : 'surface'"
              variant="flat"
              class="elevation-2"
              @click="toggleFavorite"
            >
              <v-icon :icon="isFavorite ? 'mdi-heart' : 'mdi-heart-outline'" />
            </v-btn>
          </v-img>

          <!-- Área de detalles del producto con padding -->
          <v-card-text class="pt-4">
            
            <!-- Encabezado: Categoría y Marca en texto secundario -->
            <div class="d-flex justify-space-between align-center mb-1">
              <span
                class="text-caption text-uppercase font-weight-bold"
                style="color: rgb(var(--v-theme-on-surface))"
              >
                {{ product.category }}
              </span>
              <span class="text-caption text-medium-emphasis">
                Marca: {{ product.brand }}
              </span>
            </div>

            <!-- Nombre del producto -->
            <h3 class="text-h6 font-weight-bold mb-2 text-truncate">
              {{ product.name }}
            </h3>

            <!-- Valoración del producto (Estrellas interactivas / lecturas) -->
            <div class="d-flex align-center ga-2 mb-3">
              <v-rating
                v-model="rating"
                color="warning"
                density="compact"
                half-increments
                readonly
                size="small"
              />
              <span class="text-caption font-weight-bold text-medium-emphasis">
                ({{ rating }})
              </span>
            </div>

            <!-- Etiquetas para especificaciones técnicas -->
            <div class="d-flex flex-wrap ga-1 mb-4">
              <v-chip
                v-for="(spec, index) in product.specs"
                :key="index"
                size="x-small"
                color="secondary"
                variant="tonal"
              >
                {{ spec }}
              </v-chip>
            </div>

            <!-- Fila de precios con bordes arriba y abajo y relleno vertical -->
            <v-row class="my-1 border-top border-bottom py-2 align-center">
              <!-- Columna izquierda con el precio de descuento / principal -->
              <v-col cols="6">
                <div class="text-caption text-medium-emphasis">Precio Oferta</div>
                <div class="text-h5 font-weight-bold text-success">
                  ${{ product.discountPrice }}
                </div>
              </v-col>
              
              <!-- Columna derecha con el precio regular tachado -->
              <v-col cols="6" class="text-right">
                <div class="text-caption text-medium-emphasis">Precio Regular</div>
                <div class="text-subtitle-1 text-decoration-line-through text-medium-emphasis">
                  ${{ product.regularPrice }}
                </div>
              </v-col>
            </v-row>

          </v-card-text>

          <!-- Sección inferior para las acciones y botones de interacción dinámica -->
          <v-card-actions class="px-4 pb-4">
            <!-- Botón que ocupa todo el ancho y cambia de color, ícono y estado según 'isAddedToCart' -->
            <v-btn
              block
              size="large"
              :color="isAddedToCart ? 'accent' : 'primary'"
              :variant="isAddedToCart ? 'tonal' : 'flat'"
              :prepend-icon="isAddedToCart ? 'mdi-cart-check' : 'mdi-cart-plus'"
              @click="toggleCart"
            >
              <!-- Texto dinámico según el estado del carrito -->
              {{ isAddedToCart ? 'Agregado al Carrito' : 'Agregar al Carrito' }}
            </v-btn>
          </v-card-actions>

        </v-card>

      </v-col>
    </v-row>
  </v-container>
</template>