<template>
  <div class="component-card">
    <h3>Historial de ventas</h3>

    <!-- Mensaje cuando no hay ventas -->
    <div v-if="sales.length === 0" class="empty-message">
      No hay ventas registradas. Usa el formulario para crear una.
    </div>

    <!-- Tabla responsiva de ventas -->
    <div v-else class="table-responsive">
      <table class="sales-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio unit.</th>
            <th>Subtotal</th>
            <th>Fecha</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sale in salesWithDetails" :key="sale.id">
            <td data-label="Producto">{{ sale.productName }}</td>
            <td data-label="Cantidad">{{ sale.quantity }}</td>
            <td data-label="Precio unit.">${{ sale.price }}</td>
            <td data-label="Subtotal"><strong>${{ sale.total }}</strong></td>
            <td data-label="Fecha">{{ sale.date }}</td>
            <td data-label="Acciones">
              <button @click="deleteSale(sale.id)" class="btn-icon" title="Eliminar venta">
                Eliminar
              </button> <!-- binding de eventos @click Botón para eliminar la venta, emite el id de la venta a eliminar -->
            </td>
          </tr>
          <!-- Fila de total general -->
          <tr class="total-row">
            <td colspan="3">Total acumulado</td>
            <td colspan="2"><strong>${{ totalSales }}</strong></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
/**
 * SaleList.vue - Listado de ventas con detalles y total general
 *
 * Props:
 *   - sales: array de ventas (cada una con productId, quantity, date)
 *   - products: array de productos (para obtener nombre y precio)
 *
 * Emits:
 *   - delete: emite el id de la venta a eliminar
 *
 * Computed:
 *   - salesWithDetails: enriquece cada venta con nombre del producto, precio unitario y subtotal
 *   - totalSales: suma de todos los subtotales
 */
export default {
  name: 'SaleList',
  props: {
    sales: {
      type: Array,
      required: true
    },
    products: {
      type: Array,
      required: true
    }
  },
  emits: ['delete'],
  computed: {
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
    totalSales() {
      return this.salesWithDetails.reduce((sum, sale) => sum + sale.total, 0);
    }
  },
  methods: { // Método para manejar la eliminación de una venta
    deleteSale(id) {
      this.$emit('delete', id);
    }
  }
}
</script>

<style scoped>
.sales-table {
  width: 100%;
  border-collapse: collapse;
}
.sales-table th,
.sales-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e9eddf;
}
.sales-table th {
  background-color: #f4f7ef;
  color: var(--primary-green-dark);
}
.total-row {
  background: #f4f9ef;
  font-weight: bold;
}
.btn-icon {
  background: none;
  border: none;
  color: var(--danger);
  cursor: pointer;
  font-size: 0.9rem;
  text-decoration: underline;
  padding: 4px 8px;
}
.btn-icon:hover {
  color: #c9302c;
}
.empty-message {
  text-align: center;
  padding: 40px;
  color: #8b9a7a;
}
/* Responsive para móviles */
@media (max-width: 600px) {
  .sales-table thead {
    display: none;
  }
  .sales-table tr {
    display: block;
    margin-bottom: 1rem;
    border: 1px solid #e0e6d6;
    border-radius: 16px;
    padding: 10px;
  }
  .sales-table td {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #eee;
    padding: 8px;
  }
  .sales-table td::before {
    content: attr(data-label);
    font-weight: bold;
    width: 40%;
  }
  .total-row td::before {
    content: none;
  }
  .total-row td:first-child {
    font-weight: bold;
  }
}
</style>