import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const statuses = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];

export default function Tasks () {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', categoryId: '', priority: 'MEDIUM', dueDate: '' });
  const [filters, setFilters] = useState({ status: '', categoryId: '', search: '', from: '', to: '' });

  async function load () {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v); });
    const [{ data: t }, { data: c }] = await Promise.all([
      api.get(`/tasks?${params.toString()}`),
      api.get('/categories')
    ]);
    setTasks(t); setCategories(c);
  }

  useEffect(() => { load(); }, [filters]);

  async function handleSubmit (e) {
    e.preventDefault();
    await api.post('/tasks', { ...form, categoryId: form.categoryId ? Number(form.categoryId) : undefined, dueDate: form.dueDate || undefined });
    setForm({ title: '', description: '', categoryId: '', priority: 'MEDIUM', dueDate: '' });
    load();
  }

  async function remove (id) {
    if (!confirm('Eliminar tarea?')) return;
    await api.delete(`/tasks/${id}`);
    load();
  }

  function onDragStart (e, id) {
    e.dataTransfer.setData('text/plain', id);
  }
  function onDragOver (e) { e.preventDefault(); }
  async function onDrop (e, status) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    await api.put(`/tasks/${id}`, { status });
    load();
  }

  async function exportFormat (fmt) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v); });
    const url = `http://localhost:4000/api/tasks/export/${fmt}?${params.toString()}`;
    window.open(url, '_blank');
  }

  function toggleTheme () {
    document.body.classList.toggle('light');
  }

  return (
    <div className="grid" style={{ gap: '1rem' }}>
      <div className="card">
        <h3>Nueva Tarea</h3>
        <form onSubmit={handleSubmit} className="grid" style={{ gap: '.5rem', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))' }}>
          <input placeholder="Título" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
          <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}>
            <option value="">Sin categoría</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
            <option>LOW</option><option>MEDIUM</option><option>HIGH</option>
          </select>
          <input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
          <textarea placeholder="Descripción" value={form.description} style={{ gridColumn: '1/-1' }} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          <button className="btn" style={{ gridColumn: '1/-1' }}>Guardar</button>
        </form>
      </div>
    <div className="card">
        <div className="searchbar">
          <input placeholder="Buscar..." value={filters.search} onChange={e => setFilters(f => ({ ...f, search: e.target.value }))} />
          <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
            <option value="">Estado</option>
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={filters.categoryId} onChange={e => setFilters(f => ({ ...f, categoryId: e.target.value }))}>
            <option value="">Categoría</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input type="date" value={filters.from} onChange={e => setFilters(f => ({ ...f, from: e.target.value }))} title="Desde" />
          <input type="date" value={filters.to} onChange={e => setFilters(f => ({ ...f, to: e.target.value }))} title="Hasta" />
      <button className="btn outline" type="button" onClick={() => exportFormat('csv')}>Exportar CSV</button>
      <button className="btn outline" type="button" onClick={() => exportFormat('pdf')}>Exportar PDF</button>
      <button className="btn" type="button" onClick={toggleTheme}>Tema</button>
        </div>
        <div className="kanban">
          {statuses.map(st => (
            <div key={st} className="kanban-column" onDragOver={onDragOver} onDrop={(e) => onDrop(e, st)}>
              <h3>{st.replace('_', ' ')}</h3>
              <div className="kanban-tasks">
                {tasks.filter(t => t.status === st).map(t => {
                  const overdue = t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'COMPLETED';
                  return (
                  <div key={t.id} className="task-card" draggable onDragStart={(e) => onDragStart(e, t.id)} style={overdue ? { border: '1px solid var(--danger)' } : undefined}>
                    <div className="flex space-between" style={{ fontWeight: 600 }}>
                      <span>{t.title}</span>
                      <button onClick={() => remove(t.id)} style={{ background: 'transparent', color: 'var(--danger)', border: 'none' }}>×</button>
                    </div>
                    {t.category && <span style={{ fontSize: '.65rem' }}><span className="category-dot" style={{ background: t.category.color }} />{t.category.name}</span>}
                    {t.dueDate && <span style={{ fontSize: '.6rem', opacity:.8, color: overdue ? 'var(--danger)' : 'inherit' }}>{overdue ? 'Vencida ' : 'vence '} {new Date(t.dueDate).toLocaleDateString()}</span>}
                  </div>
                );})}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
