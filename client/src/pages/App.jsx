import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../context/AuthContext.jsx';
import Dashboard from './Dashboard.jsx';
import Login from './Login.jsx';
import Tasks from './Tasks.jsx';
import Categories from './Categories.jsx';

function PrivateRoute ({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App () {
  return (
    <AuthProvider>
      <div>
        <Header />
        <main className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/tasks" element={<PrivateRoute><Tasks /></PrivateRoute>} />
            <Route path="/categories" element={<PrivateRoute><Categories /></PrivateRoute>} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

function Header () {
  const { user, logout } = useAuth();
  return (
    <header className="appbar">
      <h1>Gestor Tareas</h1>
      {user && (
        <nav className="flex gap">
          <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/tasks">Tareas</NavLink>
            <NavLink to="/categories">Categorías</NavLink>
          <button className="btn outline" onClick={logout}>Salir</button>
        </nav>
      )}
    </header>
  );
}
