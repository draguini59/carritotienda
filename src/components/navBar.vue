<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCarritoStore } from '../stores/carrito.js'

const carritoStore = useCarritoStore()
const { items, totalArticulos } = storeToRefs(carritoStore)
const { eliminarProducto, vaciarCarrito } = carritoStore

const formatoMoneda = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
})

function obtenerPrecio(item) {
  const precio = Number(item.precioDescuento ?? item.precio ?? item.discountPrice ?? 0)
  return Number.isFinite(precio) ? precio : 0
}

function obtenerNombre(item) {
  return item.nombre ?? item.name ?? 'Artículo'
}

const totalCompra = computed(() => items.value.reduce((total, item) => total + obtenerPrecio(item), 0))

function realizarCompra() {
  if (items.value.length === 0) return

  const fecha = new Date()
  const detalle = items.value.map(
    (item, index) => `${index + 1}. ${obtenerNombre(item)} - ${formatoMoneda.format(obtenerPrecio(item))}`,
  )
  const contenido = [
    'TICKET DE COMPRA',
    `Fecha: ${fecha.toLocaleString('es-MX')}`,
    `Artículos: ${items.value.length}`,
    '',
    ...detalle,
    '',
    `TOTAL: ${formatoMoneda.format(totalCompra.value)}`,
  ].join('\n')
  const archivo = new Blob([`\uFEFF${contenido}`], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(archivo)
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = 'ticket.txt'
  document.body.appendChild(enlace)
  enlace.click()
  enlace.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  vaciarCarrito()
}
</script>

<template>
<v-app-bar>
  <v-app-bar-title>Librería</v-app-bar-title>
  <v-spacer></v-spacer>
  <v-menu location="bottom end" :close-on-content-click="false">
    <template #activator="{ props }">
      <v-btn v-bind="props" icon aria-label="Abrir carrito">
        <v-badge :content="totalArticulos" :model-value="totalArticulos > 0" overlap>
          <v-icon icon="mdi-cart" size="large"></v-icon>
        </v-badge>
      </v-btn>
    </template>

    <v-card min-width="320" max-width="420">
      <v-card-title>Tu carrito ({{ totalArticulos }})</v-card-title>
      <v-divider />
      <v-card-text v-if="items.length === 0" class="text-medium-emphasis">
        Todavía no hay artículos en el carrito.
      </v-card-text>
      <template v-else>
        <v-list class="cart-items">
          <v-list-item
            v-for="(item, index) in items"
            :key="`${item.id ?? item.nombre ?? 'articulo'}-${index}`"
            :prepend-avatar="item.imagen"
            :title="obtenerNombre(item)"
            :subtitle="formatoMoneda.format(obtenerPrecio(item))"
          >
            <template #append>
              <v-btn
                icon="mdi-delete-outline"
                color="secondary"
                variant="text"
                :aria-label="`Eliminar ${obtenerNombre(item)} del carrito`"
                @click="eliminarProducto(index)"
              />
            </template>
          </v-list-item>
        </v-list>
        <v-divider />
        <v-card-text class="d-flex justify-space-between align-center">
          <span>Total</span>
          <strong>{{ formatoMoneda.format(totalCompra) }}</strong>
        </v-card-text>
        <v-card-actions class="pa-4 pt-0">
          <v-btn
            block
            color="primary"
            prepend-icon="mdi-cash-register"
            style="color: rgb(var(--v-theme-on-surface))"
            @click="realizarCompra"
          >
            Comprar y descargar ticket
          </v-btn>
        </v-card-actions>
      </template>
    </v-card>
  </v-menu>
</v-app-bar>
</template>

<style scoped>
.cart-items {
  max-height: 320px;
  overflow-y: auto;
}
</style>
