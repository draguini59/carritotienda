<script setup>
defineOptions({ name: 'TiendaCatalogo' })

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
    precioDescuento: 319,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780307743664-L.jpg',
  },
  {
    id: 2,
    nombre: 'Dracula',
    categoria: 'Terror',
    marca: 'Bram Stoker',
    precioDescuento: 279,
    imagen: 'https://ia800100.us.archive.org/view_archive.php?archive=/5/items/l_covers_0012/l_covers_0012_62.zip&file=0012622155-L.jpg',
  },
  {
    id: 3,
    nombre: 'Frankenstein',
    categoria: 'Terror',
    marca: 'Mary Shelley',
    precioDescuento: 259,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg',
  },
  {
    id: 4,
    nombre: 'La paciente silenciosa',
    categoria: 'Suspenso',
    marca: 'Alex Michaelides',
    precioDescuento: 359,
    imagen: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg',
  },
  {
    id: 5,
    nombre: '1984',
    categoria: 'Distopía',
    marca: 'George Orwell',
    precioDescuento: 299,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg',
  },
  {
    id: 6,
    nombre: 'Matar a un ruiseñor',
    categoria: 'Novela',
    marca: 'Harper Lee',
    precioDescuento: 319,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg',
  },
  {
    id: 7,
    nombre: 'El dador de recuerdos',
    categoria: 'Distopía',
    marca: 'Lois Lowry',
    precioDescuento: 259,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780544336261-L.jpg',
  },
  {
    id: 8,
    nombre: 'Iliada',
    categoria: 'Épica',
    marca: 'Homero',
    precioDescuento: 299,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780140275360-L.jpg',
  },
  {
    id: 9,
    nombre: 'Odisea',
    categoria: 'Épica',
    marca: 'Homero',
    precioDescuento: 299,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780140268867-L.jpg',
  },
  {
    id: 10,
    nombre: 'Fahrenheit 451',
    categoria: 'Distopía',
    marca: 'Ray Bradbury',
    precioDescuento: 279,
    imagen: 'https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg',
  },
  {
    id: 11,
    nombre: 'Harry Potter y la piedra filosofal',
    categoria: 'Fantasía',
    marca: 'J. K. Rowling',
    precioDescuento: 379,
    imagen: 'https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg',
  },
]
</script>

<template>
  <v-container class="mt-6">
    <h2>Catálogo de libros</h2>
    <p class="mb-4">Artículos en tu bolsa: <strong>{{ totalArticulos }}</strong></p>

    <!-- Botones para cada producto -->
    <div class="d-flex flex-wrap ga-3">
      <v-btn
        v-for="(prod, i) in productos"
        :key="i"
        color="secondary"
        prepend-icon="mdi-cart-plus"
        style="color: rgb(var(--v-theme-on-surface))"
        @click="agregarProducto(prod)"
      >
        Agregar {{ prod.nombre.split(' ').slice(0, 2).join(' ') }} (${{ prod.precioDescuento }})
      </v-btn>
    </div>

  </v-container>
</template>
