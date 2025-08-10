import { api } from './api.js';

export async function fetchTasks (params) {
  const res = await api.get('/tasks', { params });
  return res.data;
}
export async function fetchTaskStats () {
  const res = await api.get('/tasks/stats');
  return res.data;
}
export async function createTask (data) {
  const res = await api.post('/tasks', data);
  return res.data;
}
export async function updateTask (id, data) {
  const res = await api.put(`/tasks/${id}`, data);
  return res.data;
}
export async function deleteTask (id) {
  await api.delete(`/tasks/${id}`);
}
