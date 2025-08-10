import { api } from './api.js';

export async function fetchCategories () {
  const res = await api.get('/categories');
  return res.data;
}
export async function createCategory (data) {
  const res = await api.post('/categories', data);
  return res.data;
}
export async function updateCategory (id, data) {
  const res = await api.put(`/categories/${id}`, data);
  return res.data;
}
export async function deleteCategory (id) {
  await api.delete(`/categories/${id}`);
}
