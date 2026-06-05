<template>
  <div class="component-card">
    <h3>{{ isEditing ? 'Editar Producto' : 'Nuevo Producto' }}</h3>
    <form @submit.prevent="submitForm">
      <!-- Nombre del producto -->
      <div class="form-group">
        <label for="product-name">Nombre del producto</label>
        <input
          id="product-name"
          type="text"
          v-model="form.name"
          placeholder="Ej: Miel orgánica, Cera de abeja"
          required
        /> <!-- v-model enlaza el input con form.name, y placeholder da un ejemplo de formato esperado -->
      </div>

      <!-- Precio (número) -->
      <div class="form-group">
        <label for="product-price">Precio (MXN)</label>
        <input
          id="product-price"
          type="number"
          step="1"
          v-model.number="form.price"
          placeholder="0"
          min="0"
          required
        /> <!-- v-model.number para asegurar que se almacene como número, step=1 para evitar decimales, min=0 para evitar precios negativos, y placeholder da un ejemplo de formato esperado -->
      </div>

      <!-- Selector de productor (obligatorio) -->
      <div class="form-group">
        <label for="product-producer">Productor</label>
        <select id="product-producer" v-model="form.producerId" required> <!-- v-model enlaza el select con form.producerId, y required asegura que se seleccione un productor -->
          <option :value="null" disabled>Seleccione un productor</option>
          <option v-for="producer in producers" :key="producer.id" :value="producer.id">
            {{ producer.name }} ({{ producer.location }})
          </option>
        </select>
      </div>

      <!-- Botones de acción -->
      <div class="form-actions">
        <button type="submit">{{ isEditing ? 'Actualizar' : 'Crear' }}</button> <!-- El texto del botón cambia según el modo (crear o editar) -->
        <button type="button" v-if="isEditing" @click="cancelEdit" class="btn-secondary"> <!-- Solo muestra el botón de cancelar si estamos editando -->
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script>
/**
 * ProductForm.vue - Formulario para crear o editar productos
 *
 * Props:
 *   - initialProduct: objeto producto (con id) para editar, o null para creación
 *   - producers: array de productores necesario para el select
 *
 * Emits:
 *   - save: cuando se envía el formulario, con los datos del producto
 *   - cancel: cuando se cancela la edición
 *
 * Funcionalidad:
 *   - Modo creación / edición determinado por la presencia de initialProduct.id
 *   - Watcher que actualiza el formulario cuando cambia initialProduct
 *   - Validación simple: productor seleccionado
 */
export default {
  name: 'ProductForm',
  props: {
    initialProduct: {
      type: Object,
      default: null
    },
    producers: {
      type: Array,
      required: true
    }
  },
  emits: ['save', 'cancel'], // Definimos los eventos que este componente emitirá
  data() {
    return {
      form: {
        name: '',
        price: 0,
        producerId: null
      }
    };
  },
  computed: {
    isEditing() {
      return !!this.initialProduct && !!this.initialProduct.id;
    }
  },
  watch: {
    // Sincroniza el formulario con el producto a editar
    initialProduct: {
      handler(newVal) {
        if (newVal) {
          this.form = { ...newVal };
        } else {
          this.resetForm();
        }
      },
      immediate: true
    }
  },
  methods: { // Métodos para manejar el formulario
    resetForm() {
      this.form = { name: '', price: 0, producerId: null };
    },
    submitForm() {
      if (!this.form.producerId) {
        alert('Debe seleccionar un productor');
        return;
      }
      if (this.form.price < 0) {
        alert('El precio no puede ser negativo');
        return;
      }
      this.$emit('save', { ...this.form }); // Emitimos el evento 'save' con los datos del formulario
      if (!this.isEditing) this.resetForm();
    },
    cancelEdit() {
      this.$emit('cancel'); // Emitimos el evento de cancelación
      this.resetForm();
    }
  }
}
</script>

<style scoped>
/* Los estilos se toman de global.css, pero añadimos específicos */
.form-group {
  margin-bottom: 20px;
}
label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: var(--primary-green-dark);
}
input, select {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d6ddd0;
  border-radius: 12px;
  font-size: 1rem;
  transition: var(--transition);
}
input:focus, select:focus {
  outline: none;
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 3px rgba(76, 154, 140, 0.2);
}
.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}
.btn-secondary {
  background: #cbd5c0;
  color: #2c3e2b;
}
.btn-secondary:hover {
  background: #b8c4aa;
}
</style>