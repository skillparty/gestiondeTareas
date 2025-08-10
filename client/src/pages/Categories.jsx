import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function Categories () {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', color: '#6366f1' });

  async function load () {
    const { data } = await api.get('/categories');
    setCategories(data);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit (e) {
    e.preventDefault();
    await api.post('/categories', form);
    setForm({ name: '', color: '#6366f1' });
    load();
  }

  async function remove (id) {
    if (!confirm('Eliminar categoría?')) return;
    await api.delete(`/categories/${id}`);
    load();
  }

  return (
    <div className="grid" style={{ gap: '1rem' }}>
      <div className="card">
        <h3>Nueva Categoría</h3>
        <form onSubmit={handleSubmit} className="grid" style={{ gap: '.5rem' }}>
          <input placeholder="Nombre" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} />
          <button className="btn">Guardar</button>
        </form>
      </div>
      <div className="card">
        <h3>Categorías</h3>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '.75rem' }}>
          {categories.map(c => (
            <div key={c.id} className="card" style={{ background: '#232a35' }}>
              <div className="flex space-between center">
                <span><span className="category-dot" style={{ background: c.color }} />{c.name}</span>
                <button className="btn danger" style={{ padding: '.3rem .5rem', fontSize: '.7rem' }} onClick={() => remove(c.id)}>X</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
