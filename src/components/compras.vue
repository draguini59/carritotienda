<script setup>
import { storeToRefs } from 'pinia'
import { useCarritoStore } from '../stores/carrito.js'

const carritoStore = useCarritoStore()
const { totalArticulos } = storeToRefs(carritoStore)
const { agregarProducto } = carritoStore

const productos = [
  {
    id: 1,
    nombre: 'Carrie',
    categoria: 'Terror',
    marca: 'Stephen King',
    precioRegular: 399,
    precioDescuento: 319,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780307743664-L.jpg',
    especificaciones: ['Tapa blanda', 'Terror', 'Novela'],
  },
  {
    id: 2,
    nombre: 'Dracula',
    categoria: 'Terror',
    marca: 'Bram Stoker',
    precioRegular: 349,
    precioDescuento: 279,
    imagen: 'https://ia800100.us.archive.org/view_archive.php?archive=/5/items/l_covers_0012/l_covers_0012_62.zip&file=0012622155-L.jpg',
    especificaciones: ['Tapa blanda', 'Terror gótico', 'Clásico'],
  },
  {
    id: 3,
    nombre: 'Frankenstein',
    categoria: 'Terror',
    marca: 'Mary Shelley',
    precioRegular: 329,
    precioDescuento: 259,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg',
    especificaciones: ['Tapa blanda', 'Ciencia ficción', 'Clásico'],
  },
  {
    id: 4,
    nombre: 'La paciente silenciosa',
    categoria: 'Suspenso',
    marca: 'Alex Michaelides',
    precioRegular: 449,
    precioDescuento: 359,
    imagen: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg',
    especificaciones: ['Tapa blanda', 'Thriller psicológico', 'Misterio'],
  },
  {
    id: 5,
    nombre: '1984',
    categoria: 'Distopía',
    marca: 'George Orwell',
    precioRegular: 379,
    precioDescuento: 299,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg',
    especificaciones: ['Tapa blanda', '328 páginas', 'Clásico'],
  },
  {
    id: 6,
    nombre: 'Matar a un ruiseñor',
    categoria: 'Novela',
    marca: 'Harper Lee',
    precioRegular: 399,
    precioDescuento: 319,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg',
    especificaciones: ['Tapa blanda', 'Drama', 'Clásico'],
  },
  {
    id: 7,
    nombre: 'El dador de recuerdos',
    categoria: 'Distopía',
    marca: 'Lois Lowry',
    precioRegular: 329,
    precioDescuento: 259,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780544336261-L.jpg',
    especificaciones: ['Tapa blanda', 'Ciencia ficción', 'Juvenil'],
  },
  {
    id: 8,
    nombre: 'Iliada',
    categoria: 'Épica',
    marca: 'Homero',
    precioRegular: 379,
    precioDescuento: 299,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780140275360-L.jpg',
    especificaciones: ['Tapa blanda', 'Poesía épica', 'Clásico'],
  },
  {
    id: 9,
    nombre: 'Odisea',
    categoria: 'Épica',
    marca: 'Homero',
    precioRegular: 379,
    precioDescuento: 299,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780140268867-L.jpg',
    especificaciones: ['Tapa blanda', 'Poesía épica', 'Clásico'],
  },
  {
    id: 10,
    nombre: 'Fahrenheit 451',
    categoria: 'Distopía',
    marca: 'Ray Bradbury',
    precioRegular: 349,
    precioDescuento: 279,
    imagen: 'https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg',
    especificaciones: ['Tapa blanda', 'Ciencia ficción', 'Clásico'],
  },
  {
    id: 11,
    nombre: 'Harry Potter y la piedra filosofal',
    categoria: 'Fantasía',
    marca: 'J. K. Rowling',
    precioRegular: 459,
    precioDescuento: 379,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg',
    especificaciones: ['Tapa blanda', 'Fantasía', 'Juvenil'],
  },
]
</script>

<template>
  <v-container class="py-6">
    <h1 class="text-h4 mb-2">Libros</h1>
    <p class="mb-6">Artículos en tu carrito: <strong>{{ totalArticulos }}</strong></p>

    <v-row>
      <v-col v-for="producto in productos" :key="producto.id" cols="12" sm="6" lg="4">
        <v-card class="rounded-xl h-100" elevation="4">
          <v-img :src="producto.imagen" height="350" contain class="pa-3 bg-surface-variant" />
          <v-card-text>
            <div class="d-flex justify-space-between align-center mb-1">
              <span
                class="text-caption text-uppercase font-weight-bold"
                style="color: rgb(var(--v-theme-on-surface))"
              >
                {{ producto.marca }}
              </span>
              <v-chip size="x-small" color="secondary" variant="tonal">
                {{ producto.categoria }}
              </v-chip>
            </div>

            <h2 class="text-h6 font-weight-bold mb-3">{{ producto.nombre }}</h2>

            <div class="d-flex flex-wrap ga-1 mb-4">
              <v-chip
                v-for="especificacion in producto.especificaciones"
                :key="especificacion"
                size="small"
                variant="tonal"
              >
                {{ especificacion }}
              </v-chip>
            </div>

            <div class="d-flex align-center ga-2">
              <span class="text-h6 font-weight-bold text-success">
                ${{ producto.precioDescuento.toFixed(2) }}
              </span>
              <span class="text-body-2 text-decoration-line-through text-medium-emphasis">
                ${{ producto.precioRegular.toFixed(2) }}
              </span>
            </div>
          </v-card-text>

          <v-card-actions class="px-4 pb-4">
            <v-btn
              block
              color="primary"
              prepend-icon="mdi-cart-plus"
              style="color: rgb(var(--v-theme-on-surface))"
              @click="agregarProducto(producto)"
            >
              Agregar al carrito
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

  </v-container>
</template>
