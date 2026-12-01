import { defineStore } from 'pinia'
import { ref,computed } from 'vue'



export const useCarritoStore = defineStore('carrito', () => {
// State (datos)
const items = ref([])
// Getters (estados calculados)
const totalArticulos = computed(() => items.value.length)
// Actions (funciones que modifican el estado)
function agregarProducto(producto) {
  items.value.push(producto)
}

function eliminarProducto(index) {
  if (index >= 0 && index < items.value.length) {
    items.value.splice(index, 1)
  }
}

function vaciarCarrito() {
  items.value = []
}

return { items, totalArticulos, agregarProducto, eliminarProducto, vaciarCarrito }

})

