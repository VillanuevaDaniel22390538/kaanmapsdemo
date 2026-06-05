<template>
  <nav class="app-tabs">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      @click="$emit('change-tab', tab.key)"
      :class="{ active: activeTab === tab.key }"
      :aria-label="`Ir a ${tab.label}`"
    > <!-- (v-on) El botón emite un evento 'change-tab' con la clave de la pestaña al hacer clic, y se aplica la clase 'active' si es la pestaña activa -->
      {{ tab.label }}
    </button> 
  </nav>
</template>

<script>
/**
 * AppTabs.vue - Componente de navegación por pestañas
 * 
 * Recibe un array de pestañas (cada una con key y label) y la pestaña activa.
 * Emite un evento 'change-tab' con la clave de la nueva pestaña.
 */
export default {
  name: 'AppTabs',
  props: {
    tabs: {
      type: Array,
      required: true,
      validator: (tabs) => tabs.every(tab => tab.key && tab.label)
    },
    activeTab: {
      type: String,
      required: true
    }
  },
  emits: ['change-tab'] 
}
</script>

<style scoped>
.app-tabs {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.app-tabs button {
  background: white;
  color: var(--primary-green);
  font-weight: 600;
  padding: 10px 24px;
  border-radius: 40px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.app-tabs button.active {
  background: var(--primary-green);
  color: white;
  box-shadow: 0 4px 12px rgba(44,110,73,0.3);
}

.app-tabs button:hover:not(.active) {
  background: #e2e8dc;
  transform: translateY(-2px);
}
</style>