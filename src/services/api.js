/**
 * api.js - Servicio de acceso a datos (Modelo)
 * 
 * Este archivo centraliza todas las peticiones HTTP a json-server.
 * Utiliza fetch API y expone funciones asíncronas para cada operación CRUD.
 * 
 * Endpoints:
 * - /producers  : productores
 * - /products   : productos
 * - /sales      : ventas
 */

const API_URL = 'http://localhost:3000';

// =================== PRODUCTORES ===================

/**
 * Obtiene la lista completa de productores.
 * @returns {Promise<Array>} Lista de productores
 */
export async function getProducers() {
  const res = await fetch(`${API_URL}/producers`);
  if (!res.ok) throw new Error('Error al cargar productores');
  return res.json();
}

/**
 * Crea un nuevo productor.
 * @param {Object} producer - Objeto con name, location, contact (sin id)
 * @returns {Promise<Object>} Productor creado con id asignado
 */
export async function createProducer(producer) {
  const res = await fetch(`${API_URL}/producers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producer)
  });
  if (!res.ok) throw new Error('Error al crear productor');
  return res.json();
}

/**
 * Actualiza un productor existente (PUT reemplaza todo el recurso).
 * @param {number} id - ID del productor
 * @param {Object} producer - Datos actualizados
 * @returns {Promise<Object>} Productor actualizado
 */
export async function updateProducer(id, producer) {
  const res = await fetch(`${API_URL}/producers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producer)
  });
  if (!res.ok) throw new Error('Error al actualizar productor');
  return res.json();
}

/**
 * Elimina un productor por su ID.
 * @param {number} id 
 * @returns {Promise<boolean>} true si se eliminó correctamente
 */
export async function deleteProducer(id) {
  const res = await fetch(`${API_URL}/producers/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar productor');
  return true;
}

// =================== PRODUCTOS ===================

export async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error('Error al cargar productos');
  return res.json();
}

export async function createProduct(product) {
  const res = await fetch(`${API_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
  if (!res.ok) throw new Error('Error al crear producto');
  return res.json();
}

export async function updateProduct(id, product) {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
  if (!res.ok) throw new Error('Error al actualizar producto');
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar producto');
  return true;
}

// =================== VENTAS ===================

export async function getSales() {
  const res = await fetch(`${API_URL}/sales`);
  if (!res.ok) throw new Error('Error al cargar ventas');
  return res.json();
}

export async function createSale(sale) {
  const res = await fetch(`${API_URL}/sales`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sale)
  });
  if (!res.ok) throw new Error('Error al registrar venta');
  return res.json();
}

export async function deleteSale(id) {
  const res = await fetch(`${API_URL}/sales/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar venta');
  return true;
}