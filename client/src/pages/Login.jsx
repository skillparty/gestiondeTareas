import { useState } from 'react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Navigate } from 'react-router-dom';

export default function Login () {
  const { user, login } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit (e) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      if (mode === 'register') {
        await api.post('/auth/register', form);
      }
      const { data } = await api.post('/auth/login', { email: form.email, password: form.password });
      login(data.token, data.user);
    } catch (e) {
      setError(e.response?.data?.error || e.message);
    } finally { setLoading(false); }
  }

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <div className="card">
        <h2>{mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>
        <form onSubmit={handleSubmit} className="grid" style={{ gap: '.75rem' }}>
          {mode === 'register' && (
            <input placeholder="Nombre" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          )}
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
          {error && <div style={{ color: 'var(--danger)', fontSize: '.8rem' }}>{error}</div>}
          <button className="btn" disabled={loading}>{loading ? '...' : (mode === 'login' ? 'Entrar' : 'Registrarse')}</button>
        </form>
        <button className="btn outline" style={{ marginTop: '.75rem' }} onClick={() => setMode(m => m === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Crear cuenta nueva' : 'Ya tengo cuenta'}
        </button>
      </div>
    </div>
  );
}
