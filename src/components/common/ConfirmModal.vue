<template>
  <!-- Modal con fondo semitransparente que cierra al hacer clic fuera -->
  <div v-if="visible" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-container">
      <h3>Confirmar eliminación</h3>
      <p>
        ¿Estás seguro de eliminar este {{ entityType }}?
        La acción no se puede deshacer.
      </p>
      <div class="modal-buttons">
        <button @click="$emit('confirm')" class="btn-danger">Eliminar</button>
        <button @click="$emit('close')" class="btn-secondary">Cancelar</button>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * ConfirmModal.vue - Modal de confirmación genérico
 * 
 * Props:
 *   - visible: boolean que controla si se muestra el modal.
 *   - entityType: string que describe el tipo de entidad (productor, producto, venta).
 * 
 * Eventos:
 *   - confirm: se emite cuando el usuario hace clic en "Eliminar".
 *   - close: se emite al cancelar o hacer clic fuera del modal.
 */
export default {
  name: 'ConfirmModal',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    entityType: {
      type: String,
      required: true
    }
  },
  emits: ['confirm', 'close']
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(3px);
}

.modal-container {
  background: white;
  padding: 30px;
  border-radius: 28px;
  max-width: 400px;
  width: 90%;
  text-align: center;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.2);
}

.modal-container h3 {
  margin-bottom: 16px;
  color: var(--primary-green-dark);
}

.modal-buttons {
  margin-top: 25px;
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn-danger {
  background: var(--danger);
}

.btn-danger:hover {
  background: #c9302c;
}

.btn-secondary {
  background: #cbd5c0;
  color: #2c3e2b;
}

.btn-secondary:hover {
  background: #b8c4aa;
}
</style>