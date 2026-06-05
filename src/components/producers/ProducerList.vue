<template>
  <div class="component-card">
    <h3>Lista de Productores</h3>
    
    <!-- Mensaje cuando no hay datos -->
    <div v-if="producers.length === 0" class="empty-message"> <!-- v-if para mostrar un mensaje cuando el array de productores está vacío -->
      No hay productores registrados. Usa el formulario para agregar uno.
    </div>

    <!-- Listado con v-for -->
    <ul v-else class="producers-list"> <!-- v-else para mostrar la lista solo si hay productores, y v-for para iterar sobre el array de productores -->
      <li v-for="producer in producers" :key="producer.id"> <!-- v-for ((y v-bind))para iterar sobre el array de productores, usando el id como key -->
        <div class="producer-info">
          <strong>{{ producer.name }}</strong>
          <span class="location">{{ producer.location }}</span>
          <span class="contact">{{ producer.contact }}</span>
        </div>
        <div class="actions">
          <button @click="editProducer(producer)" class="btn-edit">Editar</button> <!-- Al hacer clic en editar, se emite el productor completo para que el padre lo maneje -->
          <button @click="deleteProducer(producer.id)" class="btn-danger">Eliminar</button> <!-- Al hacer clic en eliminar, se emite el id del productor para que el padre lo maneje -->
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'ProducerList',
  props: {
    // Recibe el array de productores desde el componente padre (App)
    producers: {
      type: Array,
      required: true
    }
  }, // Prop producers es un array requerido que contiene la lista de productores a mostrar
  emits: ['edit', 'delete'],
  methods: {
    // Emite el evento 'edit' con el productor completo para que el padre lo edite
    editProducer(producer) {
      this.$emit('edit', producer);
    },
    // Emite el evento 'delete' con el id para que el padre confirme y elimine
    deleteProducer(id) {
      this.$emit('delete', id);
    }
  }
}
</script>

<style scoped>
/* Estilos específicos para este componente, complementando global.css */
.producers-list {
  list-style: none;
  margin-top: 20px;
}
.producers-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  background: #fafaf5;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 16px;
  transition: var(--transition);
}
.producers-list li:hover {
  background: #f0f4ea;
  transform: translateX(4px);
}
.producer-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.location, .contact {
  font-size: 0.85rem;
  color: #5e6e55;
}
.actions {
  display: flex;
  gap: 10px;
}
.btn-edit {
  background: var(--primary-blue);
}
.btn-edit:hover {
  background: #3d7e72;
}
.empty-message {
  text-align: center;
  padding: 40px;
  color: #8b9a7a;
}
@media (max-width: 600px) {
  .producers-list li {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
}
</style>