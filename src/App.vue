<template>
  <div id="app">
    <!-- ===================================================== -->
    <!-- CABECERA GLOBAL                                        -->
    <!-- Muestra logo y estadísticas rápidas (productores,      -->
    <!-- productos, ingresos totales).                          -->
    <!-- ===================================================== -->
    <AppHeader 
      :producers-count="producers.length"
      :products-count="products.length"
      :total-revenue="totalRevenue"
    />

    <!-- ===================================================== -->
    <!-- PESTAÑAS DE NAVEGACIÓN                                 -->
    <!-- Permite cambiar entre Dashboard, Productores,         -->
    <!-- Productos y Ventas. La pestaña activa se guarda en    -->
    <!-- localStorage para recordar la última vista del usuario-->
    <!-- ===================================================== -->
    <AppTabs 
      :tabs="tabs" 
      :active-tab="activeTab"
      @change-tab="changeTab"
    />

    <!-- ===================================================== -->
    <!-- CONTENIDO PRINCIPAL                                    -->
    <!-- Muestra el componente correspondiente según la pestaña -->
    <!-- activa. Contiene toda la lógica de presentación.      -->
    <!-- /* El componente AppContent recibe todos los datos y eventos
       necesarios para operar. Es un "presentational component"
       que delega las acciones hacia App.vue (contenedor).      */ -->     
    <!-- ===================================================== -->
    <AppContent 
      :active-tab="activeTab"
      :producers="producers"
      :products="products"
      :sales="sales"
      :editing-producer="editingProducer"
      :editing-product="editingProduct"
      @save-producer="saveProducer"
      @edit-producer="setEditingProducer"
      @delete-producer="(id) => openDeleteModal('producer', id)"
      @save-product="saveProduct"
      @edit-product="setEditingProduct"
      @delete-product="(id) => openDeleteModal('product', id)"
      @add-sale="addSale"
      @delete-sale="(id) => openDeleteModal('sale', id)"
      @cancel-producer-edit="cancelProducerEdit"
      @cancel-product-edit="cancelProductEdit"
    />

    <!-- ===================================================== -->
    <!-- MODAL DE CONFIRMACIÓN                                  -->
    <!-- Se muestra cuando el usuario intenta eliminar algo.   -->
     <!-- Pregunta confirmación antes de enviar la petición DELETE -->
    <!-- ===================================================== -->
    <ConfirmModal 
      :visible="modalVisible"
      :entity-type="modalType"
      @confirm="confirmDelete"
      @close="closeModal"
    />

    <!-- ===================================================== -->
    <!-- NOTIFICACIONES TIPO TOAST                              -->
    <!-- Muestra mensajes temporales de éxito, error o info.   -->
    <!-- /* Desaparecen automáticamente a los 3.5 segundos o al hacer clic */-->
    <!-- ===================================================== -->
    <ToastNotification 
      :toasts="toasts" 
      @remove="removeToast"
    />

    <!-- ===================================================== -->
    <!-- PIE DE PÁGINA                                          -->
    <!-- Información institucional del proyecto.               -->
    <!-- ===================================================== -->
    <AppFooter />
  </div>
</template>

<script>
// ============================================================
// IMPORTS DE SERVICIOS (API) - CAPA DE DATOS
// ============================================================
import { 
  getProducers, createProducer, updateProducer, deleteProducer,
  getProducts, createProduct, updateProduct, deleteProduct,
  getSales, createSale, deleteSale 
} from './services/api.js';

// ============================================================
// IMPORTS DE COMPONENTES
// ============================================================
import AppHeader from './components/common/AppHeader.vue';
import AppFooter from './components/common/AppFooter.vue';
import AppTabs from './components/common/AppTabs.vue';
import AppContent from './components/common/AppContent.vue';
import ConfirmModal from './components/common/ConfirmModal.vue';
import ToastNotification from './components/common/ToastNotification.vue';

// ============================================================
// CONSTANTES DE LA APLICACIÓN
// ============================================================
const STORAGE_KEY = 'kaanmaps_active_tab';  // Clave para localStorage
const TOAST_DURATION = 3500;                // Duración de toasts en ms

export default {
  name: 'App',
  components: {
    AppHeader,
    AppFooter,
    AppTabs,
    AppContent,
    ConfirmModal,
    ToastNotification
  },
  data() {
    return {
      // ---------- ESTADO DE LA APLICACIÓN ----------
      activeTab: this.getInitialTab(),   // pestaña activa (con persistencia)
      producers: [],                     // lista de productores
      products: [],                      // lista de productos
      sales: [],                         // lista de ventas
      
      // ---------- ESTADO DE EDICIÓN ----------
      editingProducer: null,             // productor que se está editando (null si no)
      editingProduct: null,              // producto que se está editando
      
      // ---------- MODAL DE CONFIRMACIÓN ----------
      modalVisible: false,               // muestra/oculta modal
      modalType: '',                     // tipo de entidad: 'producer', 'product', 'sale'
      pendingDeleteId: null,             // ID del elemento a eliminar
      
      // ---------- SISTEMA DE NOTIFICACIONES ----------
      toasts: [],                        // cola de notificaciones activas
      
      // ---------- CONTROL DE CARGA ----------
      isLoading: false,                  // indica si se están cargando datos
      
      // ---------- CONFIGURACIÓN DE PESTAÑAS ----------
      tabs: [
        { key: 'dashboard', label: 'Dashboard' },
        { key: 'producers', label: 'Productores' },
        { key: 'products', label: 'Productos' },
        { key: 'sales', label: 'Ventas' }
      ]
    };
  },
  computed: { // Propiedades computadas para cálculos derivados del estado
    /**
     * totalRevenue - Propiedad computada que calcula el ingreso total
     * Suma el subtotal (precio * cantidad) de cada venta.
     * Se recalcula automáticamente cuando cambia sales o products.
     */
    totalRevenue() {
      return this.sales.reduce((total, sale) => {
        const product = this.products.find(p => p.id === sale.productId);
        return total + (product ? product.price * sale.quantity : 0);
      }, 0);
    },
    
    /**
     * hasData - Indica si ya hay datos cargados (útil para mostrar spinners)
     */
    hasData() {
      return !this.isLoading && this.producers.length >= 0;
    }
  },
  watch: { 
    /**
     * Persistir la pestaña activa en localStorage cada vez que cambia.
     * Así cuando el usuario recarga la página, vuelve a la misma vista.
     */
    activeTab(newTab) {
      localStorage.setItem(STORAGE_KEY, newTab);
    }
  },
  async mounted() {
    // Mounted para cargar todos los datos iniciales al montar la aplicación
    await this.loadData();
  }, 
  methods: { // Métodos para manejar la lógica de la aplicación, CRUD y eventos de los componentes hijos
    // ========================================================
    // INICIALIZACIÓN Y PERSISTENCIA
    // ========================================================
    /**
     * getInitialTab - Recupera la última pestaña activa desde localStorage
     * Si no hay ninguna guardada o es inválida, retorna 'dashboard'.
     */
    getInitialTab() {
      const saved = localStorage.getItem(STORAGE_KEY);
      const validTabs = ['dashboard', 'producers', 'products', 'sales'];
      return validTabs.includes(saved) ? saved : 'dashboard';
    },
    
    /**
     * changeTab - Cambia la pestaña activa
     * @param {string} tabKey - Clave de la nueva pestaña
     */
    changeTab(tabKey) {
      this.activeTab = tabKey;
    },
    
    // ========================================================
    // CARGA DE DATOS
    // ========================================================
    /**
     * loadData - Obtiene todos los datos desde la API simulada
     * Utiliza Promise.all para hacer peticiones en paralelo.
     * Muestra toast de éxito o error según el resultado.
     */
    async loadData() {
      this.isLoading = true;
      try {
        const [producers, products, sales] = await Promise.all([
          getProducers(),
          getProducts(),
          getSales()
        ]);
        this.producers = producers;
        this.products = products;
        this.sales = sales;
        this.showToast('Datos cargados correctamente', 'success');
      } catch (error) {
        console.error('Error en loadData:', error);
        this.showToast(
          'Error al conectar con el servidor. Asegúrate de que json-server esté corriendo en el puerto 3000.',
          'error'
        );
      } finally {
        this.isLoading = false;
      }
    },
    
    // ========================================================
    // SISTEMA DE NOTIFICACIONES (TOAST)
    // ========================================================
    /**
     * showToast - Agrega una nueva notificación a la cola
     * @param {string} message - Texto a mostrar
     * @param {string} type - Tipo: 'success', 'error', 'info'
     */
    showToast(message, type = 'info') {
      const id = Date.now(); // ID único basado en timestamp
      this.toasts.push({ id, message, type });
      // Eliminar automáticamente después de TOAST_DURATION ms
      setTimeout(() => this.removeToast(id), TOAST_DURATION);
    },
    
    /**
     * removeToast - Elimina una notificación por su ID
     * @param {number} id - ID del toast a eliminar
     */
    removeToast(id) {
      this.toasts = this.toasts.filter(t => t.id !== id);
    },
    
    // ========================================================
    // MODAL DE CONFIRMACIÓN
    // ========================================================
    /**
     * openDeleteModal - Abre el modal de confirmación
     * @param {string} type - Tipo de entidad ('producer', 'product', 'sale')
     * @param {number} id - ID del elemento a eliminar
     */
    openDeleteModal(type, id) {
      this.modalType = type;
      this.pendingDeleteId = id;
      this.modalVisible = true;
    },
    
    /**
     * closeModal - Cierra el modal sin eliminar
     */
    closeModal() {
      this.modalVisible = false;
      this.pendingDeleteId = null;
    },
    
    /**
     * confirmDelete - Ejecuta la eliminación después de confirmar
     * Llama a la API correspondiente según el tipo y refresca los datos.
     */
    async confirmDelete() {
      const type = this.modalType;
      const id = this.pendingDeleteId;
      this.closeModal();
      try {
        if (type === 'producer') await deleteProducer(id);
        else if (type === 'product') await deleteProduct(id);
        else if (type === 'sale') await deleteSale(id);
        this.showToast(`${this.capitalize(type)} eliminado correctamente`, 'success');
        await this.loadData(); // Refrescar toda la aplicación
      } catch (error) {
        console.error(error);
        this.showToast(`Error al eliminar ${type}`, 'error');
      }
    },
    
    // ========================================================
    // CRUD PRODUCTORES
    // ========================================================
    /**
     * saveProducer - Guarda (crea o actualiza) un productor
     * @param {Object} producerData - Datos del productor (con o sin id)
     */
    async saveProducer(producerData) {
      try {
        if (producerData.id) {
          await updateProducer(producerData.id, producerData);
          this.showToast('Productor actualizado', 'success');
        } else {
          await createProducer(producerData);
          this.showToast('Productor creado', 'success');
        }
        await this.loadData();          // Recargar lista
        this.cancelProducerEdit();      // Salir de modo edición
      } catch (error) {
        console.error(error);
        this.showToast('Error al guardar productor', 'error');
      }
    },
    
    /**
     * setEditingProducer - Activa el modo edición para un productor
     * @param {Object} producer - Productor a editar
     */
    setEditingProducer(producer) {
      this.editingProducer = producer;
    },
    
    /**
     * cancelProducerEdit - Cancela la edición del productor
     */
    cancelProducerEdit() {
      this.editingProducer = null;
    },
    
    // ========================================================
    // CRUD PRODUCTOS
    // ========================================================
    async saveProduct(productData) {
      try {
        if (productData.id) {
          await updateProduct(productData.id, productData);
          this.showToast('Producto actualizado', 'success');
        } else {
          await createProduct(productData);
          this.showToast('Producto creado', 'success');
        }
        await this.loadData();
        this.cancelProductEdit();
      } catch (error) {
        console.error(error);
        this.showToast('Error al guardar producto', 'error');
      }
    },
    
    setEditingProduct(product) {
      this.editingProduct = product;
    },
    
    cancelProductEdit() {
      this.editingProduct = null;
    },
    
    // ========================================================
    // CREAR VENTA
    // ========================================================
    async addSale(saleData) {
      try {
        await createSale(saleData);
        this.showToast('Venta registrada exitosamente', 'success');
        await this.loadData();
      } catch (error) {
        console.error(error);
        this.showToast('Error al registrar venta', 'error');
      }
    },
    
    // ========================================================
    // UTILIDADES
    // ========================================================
    /**
     * capitalize - Convierte la primera letra de un string a mayúscula
     * @param {string} str - Texto a capitalizar
     * @returns {string} Texto capitalizado
     */
    capitalize(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    }
  }
}
</script>

<style scoped>
/* ===================================================== */
/* ESTILOS PROPIOS DE App.vue                           */
/* Solo afectan al contenedor principal de la app.     */
/* ===================================================== */
#app {
  max-width: 1300px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Opcional: animación suave al cargar la app */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
#app {
  animation: fadeIn 0.3s ease-out;
}
</style>