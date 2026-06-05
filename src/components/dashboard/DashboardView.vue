<template>
  <div class="dashboard">
    <!-- Cuadrícula de tarjetas con métricas principales -->
    <div class="stats-grid">
      <div class="stat-card">
        <h3>Productores</h3> <!-- Binding dinámico del título -->
        <p class="stat-number">{{ producers.length }}</p> <!-- Cantidad de productores, interpolación doble llave -->
        <small>Registrados en el sistema</small> <!-- Descripción breve -->
      </div>
      <div class="stat-card">
        <h3>Productos</h3> <!-- Binding dinámico del título -->
        <p class="stat-number">{{ products.length }}</p> <!-- Cantidad de productos -->
        <small>Disponibles para venta</small> <!-- Descripción breve -->
      </div>
      <div class="stat-card">
        <h3>Ventas realizadas</h3> <!-- Binding dinámico del título -->
        <p class="stat-number">{{ sales.length }}</p> <!-- Cantidad de ventas -->
        <small>Transacciones completadas</small> <!-- Descripción breve -->
      </div>
      <div class="stat-card highlight">
        <h3>Ingreso total</h3> <!-- Binding dinámico del título -->
        <p class="stat-number">${{ totalRevenue }} MXN</p> <!-- Ingreso total -->
        <small>Suma de todas las ventas</small> <!-- Descripción breve -->
      </div>
    </div>

    <!-- Sección de últimas ventas, solo si existen -->
    <div v-if="recentSales.length" class="recent-sales"> <!-- v-if para mostrar esta sección solo si hay ventas recientes -->
      <h3>Últimas ventas</h3>
      <ul>
        <li v-for="sale in recentSales" :key="sale.id"> <!-- v-for para iterar sobre las últimas ventas, mostrando información relevante -->
          <div class="sale-info">
            <strong>{{ sale.productName }}</strong>
            <span>{{ sale.quantity }} unidades</span>
            <span class="sale-total">${{ sale.total }} MXN</span>
          </div>
          <span class="date">{{ formatDate(sale.date) }}</span>
        </li>
      </ul>
    </div>

    <!-- Mensaje cuando no hay ventas -->
    <div v-else class="empty-message"> <!-- v-else para mostrar un mensaje cuando no hay ventas registradas -->
      No hay ventas registradas. Comienza a vender productos.
    </div>
  </div>
</template>

<script>
export default {
  name: 'DashboardView',
  props: {
    // Recibe los tres arreglos desde el componente padre (AppContent)
    producers: { type: Array, required: true },
    products:  { type: Array, required: true },
    sales:     { type: Array, required: true }
  },
  computed: {
    /**
     * totalRevenue: Suma de todos los subtotales de ventas.
     * Para cada venta, busca el producto asociado y calcula precio * cantidad.
     */
    totalRevenue() {
      return this.sales.reduce((total, sale) => {
        const product = this.products.find(p => p.id === sale.productId);
        return total + (product ? product.price * sale.quantity : 0);
      }, 0);
    },
    /**
     * salesWithDetails: Enriquece cada venta con el nombre del producto, precio unitario y subtotal.
     * Útil para mostrar listados detallados.
     */
    salesWithDetails() {
      return this.sales.map(sale => {
        const product = this.products.find(p => p.id === sale.productId);
        const price = product ? product.price : 0;
        const productName = product ? product.name : 'Producto eliminado';
        return {
          ...sale,
          productName,
          price,
          total: price * sale.quantity
        };
      });
    },
    /**
     * recentSales: Últimas 5 ventas (las más recientes según el orden original del array).
     * Se invierte el orden para mostrar las más nuevas primero.
     */
    recentSales() {
      return [...this.salesWithDetails].reverse().slice(0, 5);
    }
  },
  methods: {
    /**
     * Formatea una fecha ISO (YYYY-MM-DD) a formato local español.
     * Ejemplo: "2025-03-01" -> "1/3/2025"
     */
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleDateString('es-MX');
    }
  }
}
</script>

<style scoped>
/* Estilos específicos para el dashboard, usando variables globales */
.dashboard {
  background: white;
  border-radius: 28px;
  padding: 30px;
  box-shadow: var(--card-shadow);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.05);
  transition: var(--transition);
  border: 1px solid #e9eddf;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1);
}

.stat-card.highlight {
  background: linear-gradient(135deg, #f4faf0, #ffffff);
  border-left: 5px solid var(--primary-blue);
}

.stat-card h3 {
  font-size: 1.2rem;
  color: var(--primary-green-dark);
  margin-bottom: 12px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--primary-green);
  margin: 10px 0;
}

.recent-sales {
  margin-top: 20px;
  border-top: 2px solid #e2e8dc;
  padding-top: 20px;
}

.recent-sales h3 {
  margin-bottom: 16px;
  color: var(--primary-green-dark);
}

.recent-sales ul {
  list-style: none;
}

.recent-sales li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  padding: 12px 0;
  border-bottom: 1px solid #edf2e8;
}

.sale-info {
  display: flex;
  gap: 20px;
  align-items: baseline;
  flex-wrap: wrap;
}

.sale-total {
  font-weight: bold;
  color: var(--primary-blue);
}

.date {
  color: #8b9a7a;
  font-size: 0.8rem;
}

.empty-message {
  text-align: center;
  padding: 40px;
  color: #8b9a7a;
}
</style>