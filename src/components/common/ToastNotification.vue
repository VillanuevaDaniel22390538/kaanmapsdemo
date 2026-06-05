<template>
  <div class="toast-container">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      :class="['toast', toast.type]"
      @click="$emit('remove', toast.id)"
    > <!-- v-for (y tambien v-bind) para iterar sobre el array de toasts, cada toast tiene una clase basada en su tipo (success, error, info), y al hacer clic se emite un evento 'remove' con el id del toast para eliminarlo -->
      {{ toast.message }}
    </div>
  </div>
</template>

<script>
/**
 * ToastNotification.vue - Sistema de notificaciones emergentes
 * 
 * Muestra mensajes temporales (tipo toast) que desaparecen automáticamente.
 * Recibe un array de toasts, cada uno con id, message y type.
 * El tipo puede ser 'success', 'error' o 'info'.
 * 
 * Evento:
 *   - remove: se emite al hacer clic en un toast para eliminarlo manualmente.
 */
export default {
  name: 'ToastNotification',
  props: {
    toasts: {
      type: Array,
      default: () => []
    }
  },
  emits: ['remove']
}
</script>

<style scoped>
.toast-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toast {
  background: #2d3e2b;
  color: white;
  padding: 12px 24px;
  border-radius: 40px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 0.9rem;
  transition: transform 0.2s, opacity 0.2s;
  animation: slideIn 0.2s ease;
}

.toast:hover {
  transform: scale(1.02);
  opacity: 0.9;
}

.toast.success {
  background: var(--primary-green);
}

.toast.error {
  background: var(--danger);
}

.toast.info {
  background: var(--primary-blue);
}

/* Animación de entrada desde la derecha */
@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>