<template>
  <transition name="fade" mode="out-in">
    <!-- Un contenedor único para que la transición funcione correctamente -->
    <div :key="activeTab" class="app-content">
      <!-- Panel Dashboard -->
      <DashboardView
        v-if="activeTab === 'dashboard'"
        :producers="producers"
         :products="products"
        :sales="sales"
      /> <!-- v-bind El componente DashboardView recibe los datos necesarios para mostrar las métricas -->

      <!-- Panel Productores -->
      <div v-if="activeTab === 'producers'">
        <ProducerForm
          :initialProducer="editingProducer"
          @save="$emit('save-producer', $event)"
          @cancel="$emit('cancel-producer-edit')"
        /> <!-- El componente ProducerForm recibe el productor a editar (o null) y emite eventos de guardado y cancelación -->
        <ProducerList
          :producers="producers"
          @edit="$emit('edit-producer', $event)"
          @delete="$emit('delete-producer', $event)"
        /> <!-- El componente ProducerList recibe el array de productores y emite eventos de edición y eliminación -->
      </div>

      <!-- Panel Productos -->
      <div v-if="activeTab === 'products'">
        <ProductForm
          :initialProduct="editingProduct"
          :producers="producers"
          @save="$emit('save-product', $event)"
          @cancel="$emit('cancel-product-edit')"
        /> <!-- El componente ProductForm recibe el producto a editar (o null), el array de productores para el select, y emite eventos de guardado y cancelación -->
        <ProductList
          :products="products"
          :producers="producers"
          @edit="$emit('edit-product', $event)"
          @delete="$emit('delete-product', $event)"
        /> <!-- El componente ProductList recibe el array de productos y productores (para mostrar el nombre del productor), y emite eventos de edición y eliminación -->
      </div>

      <!-- Panel Ventas -->
      <div v-if="activeTab === 'sales'">
        <SaleForm
          :producers="producers"
          :products="products"
          @save="$emit('add-sale', $event)"
        /> <!-- El componente SaleForm recibe los arrays de productores y productos para los select, y emite un evento de guardado con los datos de la nueva venta -->
        <SaleList
          :sales="sales"
          :products="products"
          @delete="$emit('delete-sale', $event)"
        /> <!-- El componente SaleList recibe el array de ventas y productos (para mostrar el nombre y precio), y emite un evento de eliminación con el id de la venta a eliminar -->
      </div>
    </div>
  </transition>
</template>

<script>
/**
 * AppContent.vue - Componente contenedor del contenido principal
 * 
 * Recibe la pestaña activa y todos los datos necesarios.
 * Renderiza el componente correspondiente según activeTab.
 * Emite eventos hacia arriba (App.vue) para manejar las acciones CRUD.
 */
import DashboardView from '../dashboard/DashboardView.vue';
import ProducerList from '../producers/ProducerList.vue';
import ProducerForm from '../producers/ProducerForm.vue';
import ProductList from '../products/ProductList.vue';
import ProductForm from '../products/ProductForm.vue';
import SaleList from '../sales/SaleList.vue';
import SaleForm from '../sales/SaleForm.vue';

export default {
  name: 'AppContent',
  components: {
    DashboardView,
    ProducerList,
    ProducerForm,
    ProductList,
    ProductForm,
    SaleList,
    SaleForm
  },
  props: {
    activeTab: {
      type: String,
      required: true
    },
    producers: Array,
    products: Array,
    sales: Array,
    editingProducer: Object,
    editingProduct: Object
  },
  emits: [
    'save-producer',
    'edit-producer',
    'delete-producer',
    'cancel-producer-edit',
    'save-product',
    'edit-product',
    'delete-product',
    'cancel-product-edit',
    'add-sale',
    'delete-sale'
  ]
}
</script>

<style scoped>
.app-content {
  width: 100%;
}

/* Transición suave entre pestañas */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>