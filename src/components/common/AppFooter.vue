<template>
  <footer class="app-footer">
    <p>
      Kaan Maps - Apoyando a los productores de Quintana Roo
      <span class="separator">|</span>
      Datos simulados con json-server
    </p>
    <p class="small">
      Proyecto de demostración para Vue.js - CRUD de productores, productos y ventas
    </p>
  </footer>
</template>

<script>
/**
 * AppFooter.vue - Pie de página estático
 * 
 * Solo información institucional y aclaratoria.
 */
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
.app-footer {
  margin-top: 50px;
  text-align: center;
  font-size: 0.8rem;
  color: #6c7a5e;
  padding: 20px 0;
  border-top: 1px solid #d9decf;
}

.app-footer p {
  margin: 5px 0;
}

.separator {
  margin: 0 8px;
}

.small {
  font-size: 0.7rem;
  opacity: 0.7;
}
</style>