import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function Dashboard () {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tasks/stats').then(r => setStats(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando...</div>;

  return (
    <div className="responsive-grid">
      <div className="card">
        <h3>Total Tareas</h3>
        <p style={{ fontSize: '2rem', margin:0 }}>{stats.total}</p>
      </div>
      <div className="card">
        <h3>Por Estado</h3>
        <ul style={{ listStyle: 'none', padding:0, margin:0, fontSize: '.8rem' }}>
          {stats.byStatus.map(s => (
            <li key={s.status}>{s.status}: {s._count.status}</li>
          ))}
        </ul>
      </div>
      <div className="card">
        <h3>Vencidas</h3>
        <p style={{ fontSize: '2rem', margin:0 }}>{stats.overdue}</p>
      </div>
    </div>
  );
}
