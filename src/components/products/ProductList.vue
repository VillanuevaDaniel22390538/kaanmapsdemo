<template>
  <div class="component-card">
    <h3>Productos registrados</h3>

    <!-- Mensaje cuando no hay productos -->
    <div v-if="products.length === 0" class="empty-message"> <!-- v-if para mostrar un mensaje cuando el array de productos está vacío -->
      No hay productos. Crea uno nuevo.
    </div>

    <!-- Tabla responsiva -->
    <div v-else class="table-responsive"> <!-- v-else para mostrar la tabla solo si hay productos, y clase para hacerla responsiva -->
      <table class="products-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio (MXN)</th>
            <th>Productor</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id"> <!-- v-for para iterar sobre el array de productos, usando el id como key -->
            <td data-label="Nombre">{{ product.name }}</td>
            <td data-label="Precio">${{ product.price }}</td>
            <td data-label="Productor">
              <span class="producer-badge">{{ getProducerName(product.producerId) }}</span>
            </td>
            <td data-label="Acciones">
              <button @click="editProduct(product)" class="btn-edit">Editar</button> <!-- Al hacer clic en editar, se emite el producto completo para que el padre lo maneje -->
              <button @click="deleteProduct(product.id)" class="btn-danger">Eliminar</button> <!-- Al hacer clic en eliminar, se emite el id del producto para que el padre lo maneje -->
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
/**
 * ProductList.vue - Listado de productos con opciones de editar/eliminar
 *
 * Props:
 *   - products: array de productos
 *   - producers: array de productores (para obtener el nombre del productor asociado)
 *
 * Emits:
 *   - edit: cuando se hace clic en editar, emite el producto completo
 *   - delete: cuando se hace clic en eliminar, emite el id del producto
 *
 * Método auxiliar:
 *   - getProducerName: busca el nombre del productor por su id
 */
export default {
  name: 'ProductList',
  props: {
    products: {
      type: Array,
      required: true
    },
    producers: {
      type: Array,
      required: true
    }
  },
  emits: ['edit', 'delete'],
  methods: {
    getProducerName(producerId) {
      const producer = this.producers.find(p => p.id === producerId);
      return producer ? producer.name : 'Desconocido';
    },
    editProduct(product) {
      this.$emit('edit', product);
    },
    deleteProduct(id) {
      this.$emit('delete', id);
    }
  }
}
</script>

<style scoped>
.products-table {
  width: 100%;
  border-collapse: collapse;
}
.products-table th,
.products-table td {
  padding: 12px 10px;
  text-align: left;
  border-bottom: 1px solid #e9eddf;
}
.products-table th {
  background-color: #f4f7ef;
  color: var(--primary-green-dark);
}
.producer-badge {
  background: #e2e8dc;
  padding: 4px 12px;
  border-radius: 30px;
  font-size: 0.8rem;
}
.btn-edit {
  background: var(--primary-blue);
  margin-right: 8px;
}
.btn-edit:hover {
  background: #3d7e72;
}
.empty-message {
  text-align: center;
  padding: 40px;
  color: #8b9a7a;
}
/* Responsive: convertir tabla en tarjetas en móviles */
@media (max-width: 600px) {
  .products-table thead {
    display: none;
  }
  .products-table tr {
    display: block;
    margin-bottom: 1rem;
    border: 1px solid #e0e6d6;
    border-radius: 16px;
    padding: 10px;
  }
  .products-table td {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #eee;
    padding: 8px;
  }
  .products-table td::before {
    content: attr(data-label);
    font-weight: bold;
    width: 40%;
  }
  .products-table td:last-child {
    border-bottom: none;
  }
}
</style>