import { useEffect, useState } from 'react';
import { fetchTaskStats, fetchTasks } from '../../services/taskService.js';
import { format } from 'date-fns';

export default function DashboardPage () {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    fetchTaskStats().then(setStats);
    fetchTasks({ limit: 5, sortBy: 'created_at', sortDir: 'desc' }).then(setRecent);
  }, []);
  return (
    <div className="container fade-in">
      <h1 style={{ marginTop:0 }}>Dashboard</h1>
      {stats && (
        <div className="grid" style={{ gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', marginBottom:'1.25rem' }}>
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Completed" value={stats.completed} />
            <StatCard label="Pending" value={stats.pending} />
          <StatCard label="In Progress" value={stats.in_progress} />
          <StatCard label="Overdue" value={stats.overdue} accent="danger" />
        </div>
      )}
      <div className="grid" style={{ gap: '1rem' }}>
        <div className="card" style={{ background:'var(--color-bg-alt)', padding:'1rem', borderRadius:'var(--radius)' }}>
          <h3 style={{ marginTop:0 }}>Recent Tasks</h3>
          <ul style={{ listStyle:'none', margin:0, padding:0, fontSize:'.8rem' }}>
            {recent.map(t => (
              <li key={t.id} style={{ padding:'.5rem 0', borderTop:'1px solid var(--color-border)' }}>
                <strong>{t.title}</strong> <span style={{ opacity:.6 }}>• {t.status}</span>
                {t.due_date && <span style={{ opacity:.6 }}> • due {format(new Date(t.due_date), 'dd/MM')}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatCard ({ label, value, accent }) {
  return (
    <div className="card" style={{ background:'var(--color-surface)', padding:'1rem', borderRadius:'var(--radius)', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ fontSize:'.65rem', textTransform:'uppercase', letterSpacing:'1px', opacity:.65 }}>{label}</div>
      <div style={{ fontSize:'1.8rem', fontWeight:600, color: accent==='danger' ? 'var(--color-danger)' : 'var(--color-text)' }}>{value}</div>
    </div>
  );
}
