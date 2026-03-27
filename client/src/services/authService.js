import api from './api';

export async function loginAdmin(payload) {
  const { data } = await api.post('/auth/login', payload);
  return data;
}
