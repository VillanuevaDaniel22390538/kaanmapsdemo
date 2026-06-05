<template>
  <div class="component-card">
    <h3>Registrar nueva venta</h3>
    <form @submit.prevent="submitSale">
      <!-- Selector de productor: al cambiar actualiza los productos disponibles -->
      <div class="form-group">
        <label for="sale-producer">Productor</label>
        <select id="sale-producer" v-model="selectedProducerId" @change="onProducerChange"> <!-- v-model al cambiar el productor, se ejecuta onProducerChange para resetear el producto seleccionado -->
          <option :value="null">Seleccione un productor</option>
          <option v-for="producer in producers" :key="producer.id" :value="producer.id">
            {{ producer.name }}
          </option>
        </select>
      </div>

      <!-- Selector de producto: solo muestra los del productor seleccionado -->
      <div class="form-group">
        <label for="sale-product">Producto</label>
        <select
          id="sale-product"
          v-model="form.productId"
          required
          :disabled="!availableProducts.length"
        > <!-- v-bind El selector se deshabilita si no hay productos disponibles para el productor seleccionado -->
          <option :value="null" disabled>Seleccione producto</option>
          <option v-for="product in availableProducts" :key="product.id" :value="product.id">
            {{ product.name }} - ${{ product.price }} MXN
          </option>
        </select>
        <small v-if="selectedProducerId && availableProducts.length === 0" class="warning">
          Este productor aún no tiene productos registrados.
        </small>
      </div>

      <!-- Cantidad -->
      <div class="form-group">
        <label for="sale-quantity">Cantidad</label>
        <input
          id="sale-quantity"
          type="number"
          v-model.number="form.quantity"
          min="1"
          required
        /> <!-- v-model.number para asegurar que se almacene como número, y min=1 para evitar cantidades negativas o cero -->
      </div>

      <!-- Fecha de venta -->
      <div class="form-group">
        <label for="sale-date">Fecha de venta</label>
        <input id="sale-date" type="date" v-model="form.date" required />
      </div>

      <!-- Botón de registro -->
      <button type="submit" :disabled="!form.productId || !form.quantity"> <!-- El botón  (V-bind) se deshabilita si no se ha seleccionado un producto o la cantidad es inválida -->
        Registrar venta
      </button> <!-- El botón se deshabilita si no se ha seleccionado un producto o la cantidad es inválida -->
    </form>
  </div>
</template>

<script>
/**
 * SaleForm.vue - Formulario para registrar una nueva venta
 *
 * Props:
 *   - producers: lista de productores
 *   - products: lista de productos (todos)
 *
 * Emits:
 *   - save: envía el objeto venta { productId, quantity, date }
 *
 * Lógica:
 *   - Al seleccionar un productor, se filtran los productos que le pertenecen (availableProducts)
 *   - Cambiar productor reinicia el producto seleccionado
 *   - Fecha por defecto: día actual en formato YYYY-MM-DD
 */
export default {
  name: 'SaleForm',
  props: {
    producers: {
      type: Array,
      required: true
    },
    products: {
      type: Array,
      required: true
    }
  },
  emits: ['save'],
  data() {
    return {
      selectedProducerId: null,
      form: {
        productId: null,
        quantity: 1,
        date: new Date().toISOString().slice(0, 10) // Fecha actual en formato local
      }
    };
  },
  computed: {
    // Propiedad computada que filtra productos del productor seleccionado
    availableProducts() {
      if (!this.selectedProducerId) return [];
      return this.products.filter(p => p.producerId === this.selectedProducerId);
    }
  },
  methods: { // Métodos para manejar el formulario
    // Se ejecuta al cambiar el productor
    onProducerChange() {
      this.form.productId = null;
    },
    submitSale() {
      if (!this.form.productId || !this.form.quantity) {
        alert('Por favor selecciona un producto y una cantidad válida');
        return;
      }
      this.$emit('save', {
        productId: this.form.productId,
        quantity: this.form.quantity,
        date: this.form.date
      });
      // Resetea producto y cantidad después de guardar (mantiene productor)
      this.form.productId = null;
      this.form.quantity = 1;
    }
  }
}
</script>

<style scoped>
.form-group {
  margin-bottom: 20px;
}
label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: var(--primary-green-dark);
}
select, input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d6ddd0;
  border-radius: 12px;
  font-size: 1rem;
}
select:disabled {
  background-color: #f4f7ef;
  cursor: not-allowed;
}
.warning {
  color: var(--danger);
  font-size: 0.8rem;
  margin-top: 4px;
  display: block;
}
button[type="submit"] {
  background: var(--primary-green);
  width: 100%;
  padding: 12px;
  font-size: 1rem;
}
button[type="submit"]:disabled {
  background: #b0c4a8;
  cursor: not-allowed;
  transform: none;
}
</style>