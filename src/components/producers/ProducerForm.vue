<template>
  <div class="component-card">
    <h3>{{ isEditing ? 'Editar Productor' : 'Nuevo Productor' }}</h3>
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="name">Nombre completo</label>
        <input id="name" type="text" v-model="form.name" placeholder="Ej: Cooperativa Maya" required /> <!-- v-model enlaza el input con form.name, y placeholder da un ejemplo de formato esperado -->
      </div>
      <div class="form-group">
        <label for="location">Ubicación</label>
        <input id="location" type="text" v-model="form.location" placeholder="Municipio / Localidad" required /> <!-- v-model enlaza el input con form.location, y placeholder da un ejemplo de formato esperado -->
      </div>
      <div class="form-group">
        <label for="contact">Contacto (email)</label>
        <input id="contact" type="email" v-model="form.contact" placeholder="correo@ejemplo.com" required /> <!-- v-model enlaza el input con form.contact, y placeholder da un ejemplo de formato esperado -->
      </div>
      <div class="form-actions">
        <button type="submit">{{ isEditing ? 'Actualizar' : 'Crear' }}</button> <!-- El texto del botón cambia según el modo (crear o editar) -->
        <button type="button" v-if="isEditing" @click="cancelEdit" class="btn-secondary">Cancelar</button> <!-- Solo muestra el botón de cancelar si estamos editando -->
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: 'ProducerForm',
  props: {
    // Si se recibe un productor (con id), estamos en modo edición.
    initialProducer: { // Prop initialProducer es un objeto que representa el productor a editar, o null para creación
      type: Object,
      default: null
    }
  },
  emits: ['save', 'cancel'], // emit 'cancel' para que el padre sepa que se canceló la edición
  data() {
    return {
      form: {
        name: '',
        location: '',
        contact: ''
      }
    }; 
  },
  computed: {
    // Propiedad computada que determina si estamos editando (hay id en initialProducer)
    isEditing() {
      return !!this.initialProducer && !!this.initialProducer.id;
    }
  },
  watch: {
    /**
     * Observa cambios en initialProducer (cuando el padre selecciona un productor para editar).
     * Actualiza el formulario con los datos del productor.
     * Si es null, resetea el formulario.
     */
    initialProducer: {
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
      this.form = { name: '', location: '', contact: '' };
    },
    submitForm() {
      // Emitimos el objeto form (puede tener id si es edición)
      this.$emit('save', { ...this.form }); // Emitimos el objeto form (puede tener id si es edición)
      if (!this.isEditing) this.resetForm(); // Solo limpia si es creación
    },
    cancelEdit() {
      this.$emit('cancel'); // Emitimos el evento de cancelación para que el padre lo maneje (limpiar selección)
      this.resetForm();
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
input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d6ddd0;
  border-radius: 12px;
  font-size: 1rem;
  transition: var(--transition);
}
input:focus {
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