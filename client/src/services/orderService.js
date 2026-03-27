import api from './api';

export async function createOrder(payload) {
  const { data } = await api.post('/orders', payload);
  return data;
}

export async function getOrders() {
  const { data } = await api.get('/orders');
  return data;
}

export async function updateOrderStatus(id, status) {
  const { data } = await api.patch(`/orders/${id}/status`, { status });
  return data;
}

export async function deleteOrder(id) {
  const { data } = await api.delete(`/orders/${id}`);
  return data;
}
