<template>
  <header class="app-header">
    <!-- Logo y título del proyecto -->
    <div class="logo">
      <h1>Kaan Maps</h1>
      <p>Productores de Quintana Roo</p>
    </div>

    <!-- Indicadores rápidos: cantidad de productores, productos e ingresos totales -->
    <div class="header-stats">
      <div class="stat-item">
        <span class="stat-value">{{ producersCount }}</span> <!--interpolacion doble llave -->
        <span class="stat-label">Productores</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value">{{ productsCount }}</span> <!--interpolacion doble llave -->
        <span class="stat-label">Productos</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-value">${{ totalRevenue }}</span> <!--interpolacion doble llave -->
        <span class="stat-label">Ventas (MXN)</span>
      </div>
    </div>
  </header>
</template>

<script>
/**
 * AppHeader.vue - Componente de cabecera global
 * 
 * Muestra el nombre del proyecto y tres métricas clave.
 * Recibe los datos desde App.vue mediante props.
 */
export default {
  name: 'AppHeader',
  props: {
    producersCount: {
      type: Number,
      required: true,
      default: 0
    },
    productsCount: {
      type: Number,
      required: true,
      default: 0
    },
    totalRevenue: {
      type: Number,
      required: true,
      default: 0
    }
  }
}
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  background: white;
  padding: 20px 32px;
  border-radius: 28px;
  box-shadow: var(--card-shadow);
  border-bottom: 3px solid var(--primary-green);
  gap: 16px;
}

.logo h1 {
  font-size: 1.9rem;
  color: var(--primary-green);
  margin-bottom: 4px;
  letter-spacing: -0.5px;
}

.logo p {
  color: #5a6e4a;
  font-size: 0.9rem;
}

.header-stats {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f4f9ef;
  padding: 8px 20px;
  border-radius: 60px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--primary-green-dark);
  line-height: 1.2;
}

.stat-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6b7c62;
}

.stat-divider {
  width: 1px;
  height: 30px;
  background: #cbdcc0;
}

/* Responsive: en móviles colocar en columna */
@media (max-width: 700px) {
  .app-header {
    flex-direction: column;
    text-align: center;
  }
  .header-stats {
    width: 100%;
    justify-content: center;
  }
}
</style>